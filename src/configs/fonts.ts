import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";

// Both families ship a Vietnamese subset so diacritics render correctly.
export const fontSans = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500"],
  display: "swap",
});
