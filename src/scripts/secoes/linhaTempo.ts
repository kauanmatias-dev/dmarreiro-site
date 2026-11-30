import { gsap, ScrollTrigger } from "../gsap";

/* COMO FUNCIONA (ideia 4): a linha vermelha enche com o scroll e cada passo acende */
export function iniciarLinhaTempo(animar: boolean) {
  const passos = document.querySelectorAll<HTMLElement>(".passo");
  if (!passos.length) return;

  if (!animar) {
    passos.forEach((p) => p.classList.add("is-ativo"));
    return;
  }

  gsap.fromTo(
    ".linha-tempo__progresso",
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: ".linha-tempo", start: "top 60%", end: "bottom 60%", scrub: true },
    },
  );

  passos.forEach((passo) => {
    ScrollTrigger.create({
      trigger: passo.querySelector(".passo__ponto"),
      start: "center 60%",
      onEnter: () => passo.classList.add("is-ativo"),
      onLeaveBack: () => passo.classList.remove("is-ativo"),
    });
  });
}
