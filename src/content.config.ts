import {defineCollection} from 'astro:content';
import {file} from 'astro/loaders';
import {z} from 'astro/zod';

const verbs = defineCollection({
    loader: file('./src/data/verbs.json'),
    schema: ({image}) => z.object({
        base_form: z.string(),
        concept: z.string(),
        infinitive: z.string(),
        past_participle: z.string(),
        past_simple: z.string(),
        image: image(),
        audio: z.string(),
        example_base: z.string(),
        example_past_simple: z.string(),
        example_past_participle: z.string(),
    })
});

export const collections = {verbs};


