# Marcx Estillore — Portfolio

Personal developer portfolio for [Marcx Estillore](https://github.com/Estillore), served at [estillore.github.io](https://estillore.github.io).

## Stack

- Vite + React + TypeScript
- Tailwind CSS + shadcn/ui + Magic UI
- Deployed with GitHub Actions → GitHub Pages

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy

Pushes to `main` run `.github/workflows/deploy.yml`, which builds the static site and publishes it with `actions/deploy-pages`.

**Repo setting required:** GitHub → Settings → Pages → Source: **GitHub Actions**.
