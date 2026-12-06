import localFont from "next/font/local";

export const manrope = localFont({
  src: [
    {
      path: "./manrope-latin.woff2",
      weight: "200 800",
      style: "normal",
    },
    {
      path: "./manrope-latin-ext.woff2",
      weight: "200 800",
      style: "normal",
    },
  ],
  variable: "--font-manrope",
  display: "swap",
});

export const instrumentSerif = localFont({
  src: [
    {
      path: "./instrument-serif-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./instrument-serif-italic-latin.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});
