import { createFileRoute } from "@tanstack/react-router";
import { Xenxoo } from "@/components/xenxoo/Xenxoo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "XENZO 2.O AFTER DARK — The Night. The Energy. The Legacy." },
      {
        name: "description",
        content:
          "Where Technology Meets Talent. Where Creativity Meets Competition. Technical battles, cultural stages and unforgettable experiences — one night only.",
      },
      { property: "og:title", content: "XENZO 2.O AFTER DARK" },
      {
        property: "og:description",
        content: "Code. Compete. Create. Conquer. The night the campus comes alive.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Xenxoo,
});
