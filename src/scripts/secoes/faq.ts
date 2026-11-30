import { gsap, ScrollTrigger } from "../gsap";

/* FAQ em formato de conversa
   - só uma pergunta aberta de cada vez; a bolha da resposta "salta" ao aparecer
   - desktop: a secção fica fixa e as perguntas abrem-se uma a uma com o scroll
   - telemóvel (ou se não couber no ecrã): funciona só com toque/clique */
export function iniciarFaq(animar: boolean) {
  const secao = document.querySelector<HTMLElement>(".faq");
  if (!secao) return;

  const itens = [...secao.querySelectorAll<HTMLDetailsElement>(".faq-item")];
  if (!itens.length) return;
  const numAtual = secao.querySelector<HTMLElement>(".js-faq-atual");
  const barra = secao.querySelector<HTMLElement>(".js-faq-barra");
  let atual = Math.max(0, itens.findIndex((item) => item.open));

  // contador "01 / 06" e barra de progresso
  function marcar(indice: number) {
    if (numAtual) numAtual.textContent = String(indice + 1).padStart(2, "0");
    if (barra) barra.style.width = ((indice + 1) / itens.length) * 100 + "%";
  }

  function abrir(indice: number) {
    itens.forEach((item, i) => {
      if (i !== indice) item.open = false;
    });
    itens[indice].open = true;
  }

  itens.forEach((item, i) => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;
      itens.forEach((outro) => {
        if (outro !== item) outro.open = false;
      });
      atual = i;
      marcar(i);

      if (animar) {
        gsap.fromTo(
          item.querySelector(".faq-item__resposta"),
          { opacity: 0, y: 14, scale: 0.94 },
          { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.7)" },
        );
      }
    });
  });

  marcar(atual);
  if (!animar) return;

  /* ---------- desktop: abrir as perguntas com o scroll ---------- */
  let gatilho: ScrollTrigger | null = null;

  // Clique numa pergunta enquanto a secção está fixa: o scroll salta para a
  // posição dessa pergunta. Assim, quem clica na última e continua a fazer
  // scroll sai do FAQ, em vez de voltar à pergunta seguinte à que estava.
  itens.forEach((item, i) => {
    item.querySelector("summary")?.addEventListener("click", () => {
      if (!gatilho || !gatilho.isActive || item.open) return; // só ao abrir
      const destino = gatilho.start + (gatilho.end - gatilho.start) * (i / itens.length) + 2;
      window.scrollTo({ top: destino, behavior: "instant" });
    });
  });

  const mm = gsap.matchMedia();
  mm.add("(min-width: 768px)", () => {
    // só fica fixa se a conversa couber no ecrã (com margem para respostas maiores)
    const grelha = secao.querySelector<HTMLElement>(".faq__grelha");
    if (!grelha || grelha.offsetHeight + 240 > window.innerHeight) return;

    gatilho = ScrollTrigger.create({
      trigger: secao,
      pin: true,
      start: "top top",
      // cada pergunta tem ~45% de um ecrã de scroll
      end: () => "+=" + window.innerHeight * 0.45 * itens.length,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const indice = Math.min(itens.length - 1, Math.floor(self.progress * itens.length));
        if (indice !== atual) abrir(indice);
      },
    });

    // quando o ecrã fica pequeno (telemóvel) o GSAP desfaz a secção fixa
    return () => {
      gatilho = null;
    };
  });
}
