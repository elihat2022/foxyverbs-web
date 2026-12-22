# FoxyVerbs
Flashcards para aprender verbos irregulares en inglés

**[Ver demo](https://foxyverbs.elihat.com)**


![Tarjeta del verbo "to arise" en Foxy Verbs](docs/captura.jpg)

## Funciones
- 135 verbos irregulares en inglés.
- Pasado simple y participio de cada verbo.
- Incluye audio de pronunciación.

## Tecnologías
- Astro y TypeScript
- CSS
- Lucide
- Cloudflare Workers

## Decisiones técnicas
Se utilizó ContentCollections en lugar de importar los datos json directamente.
Se utiliza Zod para el esquema y valida los datos de cada verbo.

Imágenes optimizadas al compilar. Se convierten las imagenes en WebP.


## Cómo ejecutarlo

Necesitas Node 22.23.4 o superior y pnpm.

```sh
git clone https://github.com/elihat2022/foxyverbs-web.git
cd foxyverbs-web
pnpm install
pnpm dev
```

## Contexto

Foxyverbs nació de mi necesidad personal para aprender los verbos irregulares en inglés. En un principio se creó la aplicación en Flutter, sin embargo, esta version web reutiliza sus datos e imágenes.

## Autor

**Elihat Cáceres** · [GitHub](https://github.com/elihat2022) · [LinkedIn](https://www.linkedin.com/in/elihat-caceres/)



