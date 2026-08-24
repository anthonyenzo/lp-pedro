import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lipedema na Musculação | Pedro Franafon",
  description: "Um guia simples para entender como adaptar o treino quando existe lipedema.",
};

const checkoutHref = "#oferta";
const supportHref = "https://wa.me/5538988046408?text=Oi%2C%20Pedro%21%20Vi%20a%20p%C3%A1gina%20do%20guia%20Lipedema%20na%20Muscula%C3%A7%C3%A3o%20e%20gostaria%20de%20tirar%20uma%20d%C3%BAvida.";

const doubts = [
  ["Tenho medo de treinar pernas", "Você não sabe se deve diminuir a carga, trocar exercícios ou simplesmente parar."],
  ["Meu corpo não responde igual", "Você se compara com outras pessoas e sente que está sempre fazendo algo errado."],
  ["Não sei quando devo insistir", "Em alguns dias o treino flui. Em outros, o desconforto muda tudo e falta direção."],
];

const inside = [
  ["Entenda o que acontece", "Uma explicação simples sobre o lipedema e como a musculação pode fazer parte da sua rotina."],
  ["Saiba como ajustar", "Veja o que pode ser mudado nos dias em que o corpo não está respondendo como de costume."],
  ["Evite os erros mais comuns", "Pare de acreditar que todo treino precisa ser leve ou que você deve se acabar para ter resultado."],
  ["Treine com mais confiança", "Entenda como escolher exercícios, descansar e avançar sem pressa."],
  ["Tenha um caminho claro", "Use um exemplo simples de treino e um checklist para não ficar perdida."],
];

const faqs = [
  ["Preciso ter diagnóstico de lipedema?", "Não. O guia também pode ajudar quem suspeita da condição e quer entender melhor o assunto. Ele não faz diagnóstico e não substitui uma avaliação profissional."],
  ["O guia traz um treino pronto?", "Ele traz um exemplo para você entender como um treino pode ser organizado. A proposta é ensinar o que observar e como fazer ajustes, porque cada pessoa responde de um jeito."],
  ["Consigo ler pelo celular?", "Sim. O material é digital e pode ser acessado pelo celular, tablet ou computador."],
  ["A musculação elimina o lipedema?", "Não. O guia não promete cura. Ele mostra como a musculação pode ajudar você a ficar mais forte e ativa dentro de uma rotina de cuidados."],
  ["Como recebo o material?", "Depois da confirmação do pagamento, o acesso ao guia será enviado para o e-mail informado na compra."],
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="inicio">
        <div className="recommendation page-shell">RECOMENDADO PARA MULHERES COM LIPEDEMA OU SUSPEITA DE LIPEDEMA</div>
        <div className="hero-grid page-shell">
          <div className="hero-copy">
            <p className="hero-name">LIPEDEMA <span>NA MUSCULAÇÃO</span></p>
            <h1>Seu corpo <strong>não precisa</strong> de mais esforço.<br />Precisa de <strong>direção.</strong></h1>
            <p className="hero-lead">O problema não é a musculação. É tentar treinar sem saber o que ajustar.</p>
            <a className="button button-primary" href={checkoutHref}>Quero acessar o guia</a>
          </div>
          <div className="hero-product" aria-label="Pedro Franafon e o guia Lipedema na Musculação">
            <div className="hero-photo"><img src="/pedro-franafon.png" alt="Pedro Henrique Franafon, personal trainer" /></div>
            <div className="hero-book"><img src="/ebook-capa.png" alt="Capa do guia Lipedema na Musculação" /></div>
            <span className="hero-chip chip-top">Sem medo</span>
            <span className="hero-chip chip-bottom">Sem exageros</span>
          </div>
        </div>
      </section>

      <section className="problem section-space">
        <div className="page-shell">
          <div className="section-heading centered">
            <p>SE ISSO ACONTECE COM VOCÊ…</p>
            <h2>Talvez não esteja faltando esforço.<br /><strong>Talvez esteja faltando clareza.</strong></h2>
          </div>
          <div className="cards-three">
            {doubts.map(([title, text], index) => (
              <article className="simple-card" key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cycle-section section-space">
        <div className="page-shell">
          <div className="section-heading centered light">
            <p>QUANDO NINGUÉM EXPLICA O QUE OBSERVAR</p>
            <h2>E aí você entra num <strong>ciclo cansativo:</strong></h2>
          </div>
          <div className="cycle" aria-label="Ciclo de treino, inchaço, dor, desânimo, culpa e recomeço">
            <div className="cycle-item cycle-1"><b>01</b><span>Treina</span></div>
            <i className="arrow arrow-1" aria-hidden="true" />
            <div className="cycle-item cycle-2"><b>02</b><span>Incha</span></div>
            <i className="arrow arrow-2" aria-hidden="true" />
            <div className="cycle-item cycle-3"><b>03</b><span>Dói</span></div>
            <i className="arrow arrow-3" aria-hidden="true" />
            <div className="cycle-item cycle-4"><b>04</b><span>Desanima</span></div>
            <i className="arrow arrow-4" aria-hidden="true" />
            <div className="cycle-item cycle-5"><b>05</b><span>Sente culpa</span></div>
            <i className="arrow arrow-5" aria-hidden="true" />
            <div className="cycle-item cycle-6"><b>06</b><span>Recomeça</span></div>
            <i className="arrow arrow-6" aria-hidden="true" />
          </div>
          <p className="cycle-note">O caminho muda quando você aprende a <strong>treinar, observar e ajustar.</strong></p>
        </div>
      </section>

      <section className="guide section-space" id="conteudo">
        <div className="page-shell guide-grid">
          <div className="guide-visual">
            <div className="book-shadow"></div>
            <img src="/ebook-capa.png" alt="E-book Lipedema na Musculação" />
            <span><b>34</b> páginas objetivas</span>
          </div>
          <div className="guide-copy">
            <div className="section-heading">
              <p>UM GUIA PARA CONSULTAR SEMPRE QUE PRECISAR</p>
              <h2>Você não precisa decorar regras.<br /><strong>Precisa saber o que observar.</strong></h2>
            </div>
            <p className="body-copy">O guia <b>Lipedema na Musculação</b> explica, de forma simples, como adaptar o treino à sua realidade. Sem promessas milagrosas, sem exercícios proibidos e sem complicação.</p>
            <div className="guide-points">
              <span>Leitura simples</span><span>Exemplos práticos</span><span>Baseado em estudos</span>
            </div>
            <a className="text-link" href={checkoutHref}>Quero conhecer o guia <b>→</b></a>
          </div>
        </div>
      </section>

      <section className="inside section-space">
        <div className="page-shell">
          <div className="section-heading centered light">
            <p>O QUE VOCÊ VAI ENCONTRAR</p>
            <h2>Um caminho simples para deixar de<br /><strong>treinar no escuro.</strong></h2>
          </div>
          <div className="inside-grid">
            {inside.map(([title, text], index) => (
              <article className={index === 0 ? "inside-card featured" : "inside-card"} key={title}>
                <b>{String(index + 1).padStart(2, "0")}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="steps-section section-space">
        <div className="page-shell">
          <div className="section-heading centered">
            <p>NA PRÁTICA, FICA ASSIM</p>
            <h2>Um treino mais consciente<br /><strong>em quatro passos.</strong></h2>
          </div>
          <div className="steps-row">
            <article><span>1</span><h3>Entenda</h3><p>Saiba o que o seu corpo está mostrando.</p></article>
            <article><span>2</span><h3>Treine</h3><p>Faça um treino que combine com o seu momento.</p></article>
            <article><span>3</span><h3>Ajuste</h3><p>Mude o necessário quando o dia estiver diferente.</p></article>
            <article><span>4</span><h3>Avance</h3><p>Progrida com calma quando o corpo estiver pronto.</p></article>
          </div>
        </div>
      </section>

      <section className="author section-space">
        <div className="page-shell author-grid">
          <div className="author-photo"><img src="/pedro-franafon.png" alt="Pedro Henrique Franafon" /></div>
          <div className="author-copy">
            <div className="section-heading light">
              <p>PRAZER, EU SOU O PEDRO</p>
              <h2>Pedro Henrique<br /><strong>Franafon</strong></h2>
            </div>
            <h3>Personal Trainer</h3>
            <p>Eu acredito que entender o treino é tão importante quanto executá-lo. Por isso, transformei o que costuma parecer complicado em uma leitura simples, direta e responsável para ajudar você a treinar com mais confiança.</p>
            <a href="https://instagram.com/pedrofranafon" target="_blank" rel="noreferrer">@pedrofranafon <b>↗</b></a>
          </div>
        </div>
      </section>

      <section className="offer section-space" id="oferta">
        <div className="page-shell offer-grid">
          <div className="offer-summary">
            <p>RECAPITULANDO…</p>
            <h2>Ao garantir o seu acesso, você recebe:</h2>
            <ul>
              <li><span>Guia digital com 34 páginas</span><b>✓</b></li>
              <li><span>Explicações simples sobre treino e lipedema</span><b>✓</b></li>
              <li><span>Orientações para adaptar dias difíceis</span><b>✓</b></li>
              <li><span>Exemplo de treino para entender a organização</span><b>✓</b></li>
              <li><span>Checklist final para consultar sempre</span><b>✓</b></li>
            </ul>
          </div>
          <div className="price-card">
            <img src="/ebook-capa.png" alt="Capa do guia" />
            <p>OFERTA DE LANÇAMENTO</p>
            <div className="old-price">De <s>R$ 34,90</s> por:</div>
            <div className="price"><span>R$</span><strong>14</strong><b>,90</b></div>
            <small>pagamento único</small>
            <a className="button button-primary" href={checkoutHref} data-checkout="pending">Quero acessar agora</a>
            <em>Acesso digital após a confirmação do pagamento</em>
          </div>
        </div>
      </section>

      <section className="assurance section-space">
        <div className="page-shell assurance-grid">
          <article className="guarantee-card"><span>7</span><div><h2>7 dias para conhecer</h2><p>Acesse o material e veja se ele faz sentido para você. Se não fizer, solicite o reembolso dentro do prazo da garantia.</p></div></article>
          <article className="support-card"><div><p>AINDA TEM DÚVIDAS?</p><h2>Fale comigo</h2><span>Me envie uma mensagem pelo WhatsApp.</span></div><a href={supportHref} target="_blank" rel="noreferrer">Conversar comigo</a></article>
        </div>
      </section>

      <section className="faq section-space" id="faq">
        <div className="page-shell faq-grid">
          <div className="section-heading"><p>DÚVIDAS FREQUENTES</p><h2>Talvez a sua resposta<br /><strong>esteja aqui.</strong></h2></div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <details key={question}>
                <summary><span>{String(index + 1).padStart(2, "0")}</span>{question}<b>+</b></summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="final-cta section-space">
        <div className="page-shell centered">
          <p>CHEGA DE TREINAR SEM SABER SE ESTÁ NO CAMINHO CERTO</p>
          <h2>Entenda seu corpo. Ajuste seu treino.<br /><strong>Siga com mais confiança.</strong></h2>
          <a className="button button-primary" href={checkoutHref}>Quero acessar por R$ 14,90</a>
        </div>
      </section>

      <footer><div className="page-shell"><p>© Pedro Henrique Franafon</p><span>Material educativo. Não substitui avaliação ou acompanhamento profissional.</span><a href={supportHref} target="_blank" rel="noreferrer">Suporte</a></div></footer>
      <a className="floating-wa" href={supportHref} target="_blank" rel="noreferrer" aria-label="Falar no WhatsApp">WhatsApp</a>
      <div className="mobile-buy"><div><s>R$ 34,90</s><b>R$ 14,90</b></div><a href={checkoutHref}>Quero acessar</a></div>
    </main>
  );
}
