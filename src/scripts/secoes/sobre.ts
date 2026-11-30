import { gsap } from "../gsap";

/* SOBRE: os números contam de 0 até ao valor quando aparecem no ecrã */
export function iniciarSobre(animar: boolean) {
  if (!animar) return;

  document.querySelectorAll<HTMLElement>("[data-contar]").forEach((el) => {
    const fim = Number(el.dataset.contar);
    const sufixo = el.dataset.sufixo || "";
    const valor = { atual: 0 };
    el.textContent = "0" + sufixo;
    gsap.to(valor, {
      atual: fim,
      duration: 1.8,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 85%", once: true },
      onUpdate: () => {
        el.textContent = Math.round(valor.atual) + sufixo;
      },
    });
  });
}
