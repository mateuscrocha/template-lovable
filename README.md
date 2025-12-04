# Lovable SPA – React + TypeScript + Vite

Base de frontend estática criada com a stack padrão do Lovable: React + TypeScript, Vite, Tailwind CSS, shadcn/ui, lucide-react e deploy via Docker/Nginx.

## Stack
- React + TypeScript
- Vite 5
- Tailwind CSS
- shadcn/ui (componentes em `src/components/ui`)
- lucide-react
- Docker + Nginx (multi-stage)

## Desenvolvimento
- Instale dependências:
  - `npm install`
- Rode em modo dev:
  - `npm run dev`
- Lint:
  - `npm run lint`
- Testes (placeholder):
  - `npm run test`

## Build de produção
- `npm run build`
- Pré-visualização local do build:
  - `npm run preview`

## Docker
- Build da imagem:
  - `docker build -t lovable-spa .`
- Rodar container:
  - `docker run -p 8080:80 lovable-spa`
- Acesse em `http://localhost:8080`

## Estrutura
- `src/pages/Home.tsx`: página inicial com Button e Card do shadcn/ui e ícone do lucide-react.
- `src/components/ui/*`: componentes base (Button, Card).
- `public/`: favicon e assets estáticos. Use `import.meta.env.BASE_URL` para paths, exemplo em `Home.tsx`.

## Notas
- A aplicação é uma SPA estática, servida por Nginx com fallback para `index.html`.
- Tailwind configurado com diretivas `@tailwind base`, `@tailwind components`, `@tailwind utilities` e alguns utilitários com `@apply`.
