# simplutils docs and playground

The Next.js site for [simplutils](https://pypi.org/project/simplutils/), intended for
`simplutils.santhanakrishnan.dev`.

## What is here

- A searchable, filterable reference for all 53 utilities.
- Copy-ready CLI commands, Python examples, inputs, and expected outputs for each tool.
- A browser-only playground for selected text utilities. Playground input stays in the
  visitor's browser; no Python service or API endpoint is used.
- Instructions for the package's separate local web UI (`simplutils ui`).
- Optional-extra and AI provider notes alongside relevant examples.

The playground is an illustrative JavaScript implementation, not a remote execution of the
Python package. The Python examples are the authoritative way to use `simplutils` itself.
Regex, file, PDF, image, QR, and AI utilities are documented with commands and Python calls
instead of being run by the hosted site.

## Run the package's local web UI

The PyPI package includes a basic web interface that runs locally on your own computer:

```bash
python -m pip install "simplutils[ui]"
simplutils ui
```

It opens at [http://localhost:8080](http://localhost:8080). This is separate from the
documentation site's browser playground and does not run as a hosted Python server on Vercel.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run lint
npm run build
npm run start
```

Deploy this folder as its own Vercel project. The app uses standard Next.js defaults and
requires no environment variables. Point the `simplutils.santhanakrishnan.dev` DNS record at
the Vercel project after adding the domain in Vercel's project settings.
