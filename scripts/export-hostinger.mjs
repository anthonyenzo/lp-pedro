import { spawn } from "node:child_process";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientDir = path.join(projectRoot, "dist", "client");
const outputDir = path.join(projectRoot, "out-hostinger");
const basePath = "/lipedema";
const publicUrl = "https://franafonpersonal.com.br/lipedema/";
const port = 3100;
const previewUrl = `http://127.0.0.1:${port}/`;
const cliPath = path.join(projectRoot, "node_modules", "vinext", "dist", "cli.js");

let serverOutput = "";
const server = spawn(process.execPath, [cliPath, "start", "--port", String(port)], {
  cwd: projectRoot,
  env: { ...process.env, PORT: String(port) },
  stdio: ["ignore", "pipe", "pipe"],
  windowsHide: true,
});

for (const stream of [server.stdout, server.stderr]) {
  stream.setEncoding("utf8");
  stream.on("data", (chunk) => {
    serverOutput += chunk;
  });
}

async function waitForPreview() {
  for (let attempt = 0; attempt < 40; attempt += 1) {
    if (server.exitCode !== null) {
      throw new Error(`O servidor de produção encerrou antes da exportação.\n${serverOutput}`);
    }

    try {
      const response = await fetch(previewUrl);
      if (response.ok) return response.text();
    } catch {
      // O servidor ainda está iniciando.
    }

    await new Promise((resolve) => setTimeout(resolve, 250));
  }

  throw new Error(`Tempo esgotado ao aguardar ${previewUrl}.\n${serverOutput}`);
}

function transformHtml(source) {
  return source
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b(?=[^>]*\brel=["']modulepreload["'])[^>]*\/?\s*>/gi, "")
    .replace(/<link\b(?=[^>]*\bas=["']script["'])[^>]*\/?\s*>/gi, "")
    .replace(/\b(href|src)=(['"])\/(?!\/)/gi, `$1=$2${basePath}/`)
    .replace(/https?:\/\/(?:127\.0\.0\.1|localhost):\d+\//gi, publicUrl);
}

function transformCss(source) {
  return source.replace(/url\((['"]?)\/(?!\/)/gi, `url($1${basePath}/`);
}

async function rewriteCssFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  await Promise.all(
    entries.map(async (entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) return rewriteCssFiles(entryPath);
      if (!entry.name.endsWith(".css")) return;

      const css = await readFile(entryPath, "utf8");
      await writeFile(entryPath, transformCss(css), "utf8");
    }),
  );
}

async function removeUnusedRuntimeFiles() {
  const staticDir = path.join(outputDir, "_next", "static");
  const staticEntries = await readdir(staticDir, { withFileTypes: true });

  await Promise.all(
    staticEntries
      .filter((entry) => entry.name !== "css")
      .map((entry) => rm(path.join(staticDir, entry.name), { recursive: true, force: true })),
  );

  await Promise.all(
    [".vite", "_headers", ".assetsignore", "vinext-client-entry-manifest.json"].map((entry) =>
      rm(path.join(outputDir, entry), { recursive: true, force: true }),
    ),
  );
}

try {
  const html = transformHtml(await waitForPreview());

  await rm(outputDir, { recursive: true, force: true });
  await mkdir(outputDir, { recursive: true });
  await cp(clientDir, outputDir, { recursive: true });
  await rewriteCssFiles(outputDir);
  await removeUnusedRuntimeFiles();
  await writeFile(path.join(outputDir, "index.html"), html, "utf8");

  if (/<script\b/i.test(html)) throw new Error("O HTML exportado ainda contém scripts do servidor React.");
  if (/\b(?:href|src)=["']\/(?!lipedema(?:\/|["']))/i.test(html)) {
    throw new Error("O HTML exportado ainda contém caminhos fora de /lipedema.");
  }
  if (!html.includes(`href="${basePath}/_next/`) || !html.includes("Lipedema na Musculação")) {
    throw new Error("O HTML exportado não contém os recursos esperados da página.");
  }

  console.log(`Exportação estática concluída em ${outputDir}`);
} finally {
  server.kill();
}
