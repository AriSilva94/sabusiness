import { Montserrat } from "next/font/google";
import localFont from "next/font/local";

export const kalista = localFont({
  src: "./fonts/Kalista-Serif-Light.ttf",
  weight: "300",
  variable: "--ff-kalista",
});

export const gotham = localFont({
  src: "./fonts/GothamBook.ttf",
  weight: "600",
  variable: "--ff-gotham",
});

export const gothamBold = localFont({
  src: "./fonts/GothamBold.ttf",
  weight: "700",
  variable: "--ff-gotham-bold",
});

export const proxima = localFont({
  src: "./fonts/Proxima-Nova-Regular.otf",
  weight: "400",
  variable: "--ff-proxima",
});

export const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "500"],
  variable: "--ff-montserrat",
});
