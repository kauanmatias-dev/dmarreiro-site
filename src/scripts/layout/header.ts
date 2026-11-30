import { gsap, reduzirMovimento } from "../gsap";

/* Header com fundo sólido depois de começar a fazer scroll */
export function iniciarHeader() {
  const header = document.querySelector<HTMLElement>(".header");
  if (!header) return;

  const atualizar = () => header.classList.toggle("is-solido", window.scrollY > 40);
  window.addEventListener("scroll", atualizar, { passive: true });
  atualizar();
}

/* Menu do telemóvel: abre/fecha e os links entram um a um */
export function iniciarMenu() {
  const botao = document.querySelector<HTMLButtonElement>(".menu-botao");
  const menu = document.querySelector<HTMLElement>(".menu");
  if (!botao || !menu) return;

  function abrir(abrir: boolean) {
    menu!.classList.toggle("is-aberto", abrir);
    menu!.setAttribute("aria-hidden", String(!abrir));
    botao!.setAttribute("aria-expanded", String(abrir));
    botao!.setAttribute("aria-label", abrir ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-aberto", abrir);

    if (abrir && !reduzirMovimento) {
      gsap.fromTo(
        ".menu__links a",
        { yPercent: 60, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.06, duration: 0.6, ease: "power3.out", delay: 0.1 },
      );
    }
  }

  botao.addEventListener("click", () => abrir(!menu.classList.contains("is-aberto")));
  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => abrir(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") abrir(false);
  });
}
