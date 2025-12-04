# Guia de Desenvolvimento

## Rodar localmente
- `npm install`
- `npm run dev`

## Build de produção
- `npm run build`
- `npm run preview`

## Docker
- Build: `docker build -t lovable-boilerplate .`
- Run: `docker run -p 8080:80 lovable-boilerplate`

## Padrões de commit
- Conventional Commits (ex.: `feat:`, `chore:`, `fix:`).

## Padrões de importação
- Alias `@` para `src`: `import X from '@/path'`.

## Lint e formatação
- Lint: `npm run lint`
- Format: `npm run format`

## Fluxo de criação
- Páginas: adicionar em `src/pages` e registrar em `src/routes`.
- Componentes: criar em `src/components/ui` ou `src/components/layout`.
