import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const articles = defineCollection({
  loader: glob({ base: "./src/content/articulos", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.enum([
      "guias",
      "averias",
      "experiencias",
      "versiones",
      "documentacion",
    ]),
    status: z.enum([
      "publicado",
      "pendiente-revision",
      "pendiente-confirmar",
      "comparativa-incompleta",
      "fotografias-pendientes",
      "necesita-actualizacion",
    ]),
    verification: z.enum([
      "confirmado",
      "varias-experiencias",
      "por-confirmar",
      "experiencia-personal",
    ]),
    publishedAt: z.coerce.date().optional(),
    updatedAt: z.coerce.date().optional(),
    source: z.string().optional(),
    pendingInfo: z.array(z.string()).default([]),
    photos: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { articulos: articles };
