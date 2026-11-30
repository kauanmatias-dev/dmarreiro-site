// GSAP instalado com npm (já não vem do CDN) e registado uma só vez
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// quem ativou "reduzir movimento" no sistema vê o site sem animações
export const reduzirMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export { gsap, ScrollTrigger, SplitText };
