import { useId } from "react";

const KERNEL_BODY =
  "M20 43C16 42.6 5.6 30 3 17.2 1.5 9.6 6 3.4 13 3c4-.3 10-.3 14 0 7 .4 11.5 6.6 10 14.2C34.4 30 24 42.6 20 43Z";
const KERNEL_GERM = "M20 39.6c-4.4 0-7-4-6-9.6 1-5.4 3.8-9.4 6-9.4s5 4 6 9.4c1 5.6-1.6 9.6-6 9.6Z";

/**
 * Dibujo del grano de maíz de la marca, con volumen. Va dentro de un <svg viewBox="0 0 40 45">.
 * `blur` > 0 añade barrido de movimiento a lo largo del grano.
 */
export function KernelArt({ blur = 0 }: { blur?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <>
      <defs>
        {/* Barrido de movimiento: más borroso a lo largo del grano que a lo ancho, como si cayera */}
        {blur ? (
          <filter id={`${id}m`} x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation={`${blur * 0.35} ${blur}`} />
          </filter>
        ) : null}
        {/* Cuerpo: amarillo maíz, luz arriba a la izquierda, borde más tostado */}
        <radialGradient id={`${id}b`} cx="0.36" cy="0.26" r="0.82">
          <stop offset="0" stopColor="#fde7b4" />
          <stop offset="0.4" stopColor="#f4c574" />
          <stop offset="0.8" stopColor="#e2a24a" />
          <stop offset="1" stopColor="#c7832f" />
        </radialGradient>
        {/* Germen: el ojo pálido del grano, con sombra arriba como si estuviera hundido */}
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7c690" />
          <stop offset="0.55" stopColor="#fbf0da" />
          <stop offset="1" stopColor="#fffaf0" />
        </linearGradient>
        <linearGradient id={`${id}i`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9c98f" />
          <stop offset="1" stopColor="#f7e3bb" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g filter={blur ? `url(#${id}m)` : undefined}>
      <path d={KERNEL_BODY} fill={`url(#${id}b)`} />
      {/* Germen: aro crema y centro café hundido */}
      <path d={KERNEL_GERM} fill={`url(#${id}g)`} />
      <path d={KERNEL_GERM} fill={`url(#${id}i)`} transform="translate(20 30.6) scale(0.6) translate(-20 -30.3)" />
      {/* Brillo de la cara de arriba */}
      <ellipse cx="13" cy="10" rx="7.5" ry="4.4" transform="rotate(-18 13 10)" fill={`url(#${id}h)`} />
      <ellipse cx="11" cy="8.6" rx="2.4" ry="1.3" transform="rotate(-18 11 8.6)" fill="#fff" opacity="0.5" />
      </g>
    </>
  );
}
