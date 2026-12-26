import { defineCollection, z } from "astro:content";

const essays = defineCollection({
    loader: async () => {
        return [];
    },

    schema: z.object({
        title: z.string(),
        created: z.date(),
        status: z.enum([
            "draft",
            "published"
        ]),
        themes: z.array(z.string()).optional(),
    }),
});

export const collections = {
    essays,
};