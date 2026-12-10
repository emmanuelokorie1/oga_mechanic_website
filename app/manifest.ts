import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Oga Mechanic Global",
    short_name: "Oga Mechanic",
    description:
      "Africa's complete automotive and mobility ecosystem — mechanics, 24/7 towing, car marketplace, rentals, and rides.",
    start_url: "/",
    display: "standalone",
    background_color: "#0F0F0F",
    theme_color: "#D10000",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
