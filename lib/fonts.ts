import localFont from "next/font/local";

export const nunito = localFont({
  src: "../app/fonts/nunito-latin.woff2",
  weight: "200 1000",
  style: "normal",
  variable: "--font-nunito",
  display: "swap",
});

export const kalam = localFont({
  src: [
    {
      path: "../app/fonts/kalam-400-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../app/fonts/kalam-700-latin.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-kalam",
  display: "swap",
});

export const caveat = localFont({
  src: "../app/fonts/caveat-latin.woff2",
  weight: "400 700",
  style: "normal",
  variable: "--font-caveat",
  display: "swap",
  preload: false,
});

export const outfit = localFont({
  src: "../app/fonts/outfit-latin.woff2",
  weight: "100 900",
  style: "normal",
  variable: "--font-outfit",
  display: "swap",
  preload: false,
});

export const jakarta = localFont({
  src: "../app/fonts/plus-jakarta-sans-latin.woff2",
  weight: "200 800",
  style: "normal",
  variable: "--font-jakarta",
  display: "swap",
  preload: false,
});

export const jetbrainsMono = localFont({
  src: "../app/fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  style: "normal",
  variable: "--font-mono",
  display: "swap",
});

export const display = outfit;
export const creative = outfit;
export const pixel = jetbrainsMono;
export const silkscreen = jetbrainsMono;
export const geist = nunito;
export const greatVibes = { className: "font-serif italic" };
export const brush = { className: "font-serif italic" };
export const fraunces = { className: "font-serif" };
