import { gsap } from "../gsap";

/* PROGRAMAS (ideia 3)
   Desktop: a secção fica fixa e os cards andam na horizontal com o scroll.
   Telemóvel (ou "reduzir movimento"): swipe com o dedo.
   Em ambos: card ativo vermelho + contador + barra de progresso. */
export function iniciarProgramas(animar: boolean) {
  const trilho = document.querySelector<HTMLElement>(".programas__trilho");
  if (!trilho) return;

  const cards = [...trilho.querySelectorAll<HTMLElement>(".pcard")];
  const progAtual = document.querySelector<HTMLElement>(".js-prog-atual");
  const progBarra = document.querySelector<HTMLElement>(".js-prog-barra");

  function ativarCard(indice: number) {
    cards.forEach((card, i) => card.classList.toggle("is-ativo", i === indice));
    if (progAtual) progAtual.textContent = String(indice + 1).padStart(2, "0");
    if (progBarra) progBarra.style.width = ((indice + 1) / cards.length) * 100 + "%";
  }

  function ativarPorSwipe() {
    if (cards.length < 2) return; // com 1 só card não há para onde deslizar
    const passo = cards[1].offsetLeft - cards[0].offsetLeft;
    ativarCard(Math.min(cards.length - 1, Math.round(trilho!.scrollLeft / passo)));
  }

  if (!animar) {
    trilho.classList.add("is-swipe");
    trilho.addEventListener("scroll", ativarPorSwipe, { passive: true });
    return;
  }

  const mm = gsap.matchMedia();

  mm.add("(min-width: 768px)", () => {
    // quanto o trilho tem de andar até o último card ficar visível
    const distancia = () => {
      const ultimo = cards[cards.length - 1];
      const margem = parseFloat(getComputedStyle(trilho).paddingRight);
      return Math.max(0, ultimo.offsetLeft + ultimo.offsetWidth + margem - trilho.clientWidth);
    };

    gsap.to(trilho, {
      x: () => -distancia(),
      ease: "none",
      scrollTrigger: {
        trigger: ".programas",
        pin: true,
        start: "top top",
        // no mínimo 1,5 ecrãs de scroll, para cada card ter tempo de ficar ativo
        end: () => "+=" + Math.max(distancia(), window.innerHeight * 1.5),
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => ativarCard(Math.min(cards.length - 1, Math.floor(self.progress * cards.length))),
      },
    });
  });

  mm.add("(max-width: 767px)", () => {
    trilho.addEventListener("scroll", ativarPorSwipe, { passive: true });
    return () => trilho.removeEventListener("scroll", ativarPorSwipe);
  });
}
