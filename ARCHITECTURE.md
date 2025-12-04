# Arquitetura

## Visão geral
Boilerplate SPA estática com React + TypeScript, Vite, Tailwind CSS, shadcn/ui e lucide-react. Deploy via Docker multi-stage servindo estáticos com Nginx.

## Estrutura de pastas
- `src/`: código da aplicação.
- `src/pages/`: páginas (ex.: `Home.tsx`).
- `src/components/ui/`: componentes base do design system (Button, Card, Input, Badge).
- `src/components/layout/`: layout compartilhado (Header, Footer).
- `src/lib/`: utilidades e constantes.
- `src/routes/`: definição simbólica de rotas.
- `public/`: assets estáticos.

## Rotas e componentes
- SPA com navegação client-side (placeholder em `src/routes/index.ts`).
- Componentes shadcn/ui simplificados e organizados em `src/components/ui`.

## Fluxo de build e deploy
- Build: `vite build` gera `dist/`.
- Docker: multi-stage (Node para build, Nginx para runtime).
- Nginx: fallback SPA (`try_files`), cache de estáticos, gzip.

## Como estender
- Adicione novos componentes em `src/components/ui`.
- Crie novas páginas em `src/pages` e registre em `src/routes`.
- Ajuste o design system em `globals.css` e `tailwind.config.js`.
