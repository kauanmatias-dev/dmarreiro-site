import type { Testemunho } from "../../config/tipos";

/* RESULTADOS: divisor antes/depois + troca de testemunhos com as setas */
export function iniciarResultados() {
  /* ---------- antes / depois ---------- */
  const comparar = document.querySelector<HTMLElement>(".comparar");
  comparar?.querySelector<HTMLInputElement>(".comparar__range")?.addEventListener("input", (e) => {
    comparar.style.setProperty("--pos", (e.target as HTMLInputElement).value + "%");
  });

  /* ---------- testemunhos (os dados vêm de cliente.resultados.testemunhos) ---------- */
  const dados = document.getElementById("dados-testemunhos");
  const bloco = document.querySelector<HTMLElement>(".testemunho__topo");
  if (!dados || !bloco) return;

  const testemunhos: Testemunho[] = JSON.parse(dados.textContent || "[]");
  if (!testemunhos.length) return;
  const texto = document.querySelector(".js-test-texto")!;
  const tags = document.querySelector(".js-test-tags")!;
  const nome = document.querySelector(".js-test-nome")!;
  const info = document.querySelector(".js-test-info")!;
  let atual = 0;

  bloco.style.transition = "opacity 0.25s ease";

  function mostrar(indice: number) {
    atual = (indice + testemunhos.length) % testemunhos.length;
    const t = testemunhos[atual];
    bloco!.style.opacity = "0";
    setTimeout(() => {
      texto.textContent = t.texto;
      tags.replaceChildren(
        ...t.tags.map((tag) => {
          const li = document.createElement("li");
          li.textContent = tag;
          return li;
        }),
      );
      nome.textContent = t.nome;
      info.textContent = t.info;
      bloco!.style.opacity = "1";
    }, 250);
  }

  document.querySelector(".js-test-ant")?.addEventListener("click", () => mostrar(atual - 1));
  document.querySelector(".js-test-seg")?.addEventListener("click", () => mostrar(atual + 1));
}
