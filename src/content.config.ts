import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

/** Prijslijst: alle rassen staan in één bestand, src/content/prijslijst.yaml. De naam van het ras is de id. */
const prijslijst = defineCollection({
  loader: file('src/content/prijslijst.yaml'),
  schema: z
    .object({
      prijs: z.number().positive().optional(),
      weinig: z.number().positive().optional(),
      veel: z.number().positive().optional(),
      zoek: z.string().optional(),
    })
    .refine((r) => (r.prijs !== undefined) !== (r.weinig !== undefined || r.veel !== undefined), {
      message: 'Vul ofwel "prijs" in, ofwel "weinig" en/of "veel".',
    }),
});

export const collections = { prijslijst };
