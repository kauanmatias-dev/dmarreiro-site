/* Ponto de entrada do JavaScript do site.
   Cada secção tem o seu módulo; se a secção não estiver na página, o módulo não faz nada. */
import { gsap, ScrollTrigger, reduzirMovimento } from "./gsap";
import { iniciarHeader, iniciarMenu } from "./layout/header";
import { iniciarHeroPalco } from "./secoes/heroPalco";
import { iniciarSobre } from "./secoes/sobre";
import { iniciarProgramas } from "./secoes/programas";
import { iniciarLinhaTempo } from "./secoes/linhaTempo";
import { iniciarResultados } from "./secoes/resultados";
import { iniciarFaq } from "./secoes/faq";

const animar = !reduzirMovimento;

iniciarHeader();
iniciarMenu();
iniciarResultados();

// secções com scroll: criadas pela ordem da página (importante para as que ficam fixas)
iniciarHeroPalco(animar);
iniciarSobre(animar);
iniciarProgramas(animar);
iniciarLinhaTempo(animar);
iniciarFaq(animar);

/* Entrada suave dos blocos ao aparecerem no ecrã */
if (animar) {
  const blocos =
    ".sobre__foto, .resultados .cabecalho, .comparar, .testemunho, .planos .cabecalho, .plano, .faq__cabecalho, .cta__bloco";
  if (document.querySelector(blocos)) {
    gsap.set(blocos, { opacity: 0, y: 40 });
    ScrollTrigger.batch(blocos, {
      start: "top 88%",
      once: true,
      // clearProps: no fim, tira o "transform" que o GSAP deixou no elemento,
      // senão ele ganhava ao CSS e o hover lift dos cards não funcionava
      onEnter: (lote) =>
        gsap.to(lote, { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power3.out", clearProps: "transform,opacity" }),
    });
  }
}

// se a ordem das secções mudar na configuração, ordena os gatilhos pela posição na página
ScrollTrigger.sort();
// recalcular posições depois de as fontes carregarem (mudam a altura do texto)
document.fonts.ready.then(() => ScrollTrigger.refresh());
