import { gsap, SplitText } from "../gsap";

/* HERO "PALCO" (ideia 1)
   1) entrada: nome gigante letra a letra, foto, título linha a linha
   2) scroll: o hero fica fixo e encolhe até ser um cartão
   As colunas de fotos NÃO dependem do scroll: deslizam sempre à mesma velocidade,
   como um vídeo (animação CSS em .coluna__faixa, no base.css). */

// tamanho final do cartão: mais pequeno no desktop, maior no telemóvel
const escalaFinal = () => (window.innerWidth < 768 ? 0.62 : 0.42);

export function iniciarHeroPalco(animar: boolean) {
  if (!document.querySelector(".palco") || !animar) return;

  /* ---------- entrada ---------- */
  const nome = new SplitText(".hero__nome", { type: "chars" });
  const titulo = new SplitText(".hero__titulo", { type: "lines", mask: "lines" });

  gsap
    .timeline({ defaults: { ease: "power3.out" } })
    .from(nome.chars, { yPercent: 110, opacity: 0, stagger: 0.05, duration: 1 })
    .from(".hero__foto", { y: 80, opacity: 0, duration: 1 }, "-=0.7")
    .from(titulo.lines, { yPercent: 100, duration: 0.8, stagger: 0.1 }, "-=0.6")
    .from([".hero .eyebrow", ".hero__texto", ".hero .botoes", ".selo"], { y: 24, opacity: 0, stagger: 0.08, duration: 0.6 }, "-=0.5");

  /* ---------- transição para a secção seguinte ----------
     A secção a seguir ao hero (ex.: Sobre) sobe POR CIMA da grelha, que continua fixa,
     com o topo em cúpula que se vai achatando, como uma folha a ser puxada.
     Para isso ela começa 1 ecrã mais acima (margin-top negativa) e o hero fica fixo
     mais 1 ecrã, o tempo que ela demora a tapar tudo. */
  const seguinte = document.querySelector(".palco")?.nextElementSibling as HTMLElement | null;
  if (seguinte) {
    seguinte.classList.add("secao-sobreposta");
    seguinte.style.marginTop = "-100vh";
    // precisa de fundo próprio para tapar as fotos
    if (getComputedStyle(seguinte).backgroundColor === "rgba(0, 0, 0, 0)") {
      seguinte.style.backgroundColor = "var(--fundo)";
    }
  }
  const sobreposicao = () => (seguinte ? window.innerHeight : 0);

  /* ---------- scroll ---------- */
  gsap
    .timeline({
      scrollTrigger: {
        trigger: ".palco",
        pin: true,
        start: "top top",
        end: () => "+=" + (window.innerHeight * 1.8 + sobreposicao()),
        scrub: 1,
        invalidateOnRefresh: true,
      },
    })
    // o hero inteiro encolhe até ser um cartão com cantos arredondados
    .to(".hero", { scale: escalaFinal, borderRadius: 28, ease: "power2.inOut", duration: 1 }, 0)
    // a grelha aproxima-se ligeiramente (efeito de profundidade)
    .fromTo(".palco__grelha", { scale: 1.15 }, { scale: 1, ease: "power2.out", duration: 1 }, 0)
    // pausa no fim: o cartão fica parado enquanto a secção seguinte sobe por cima
    .to({}, { duration: 1.4 });

  // pausa o movimento contínuo das fotos quando o hero sai do ecrã (poupa bateria)
  const palco = document.querySelector<HTMLElement>(".palco");
  if (palco && "IntersectionObserver" in window) {
    new IntersectionObserver(([entrada]) => {
      palco.classList.toggle("palco--parado", !entrada.isIntersecting);
    }).observe(palco);
  }

  // a cúpula achata-se enquanto a secção seguinte sobe do fundo até ao topo do ecrã
  if (seguinte) {
    gsap.fromTo(
      seguinte,
      { "--curva": () => window.innerHeight * 0.32 + "px" },
      {
        "--curva": "0px",
        ease: "none",
        scrollTrigger: { trigger: seguinte, start: "top bottom", end: "top top", scrub: true, invalidateOnRefresh: true },
      },
    );
  }
}
