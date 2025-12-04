# Design System

## Cores
- Primária: Azul (`#2563eb` / `bg-blue-600`).
- Neutros: Cinzas claros/escuros para textos e fundos.

## Espaçamentos
- `container`: `max-w-6xl` com `px-4`.
- `section`: `py-12 md:py-16`.

## Tipografia
- Títulos: `.title` (`text-3xl md:text-4xl`, `font-semibold`).
- Texto de cartão: `.card-text` (`text-sm`, cinzas responsivos).

## Componentes base
- Button, Card, Input, Badge em `src/components/ui`.
- Mesclagem de classes via `cn` (`tailwind-merge` + `clsx`).

## Padrões de layout
- Header e Footer em `src/components/layout`.
- Grid e flex responsivos com Tailwind.

## Uso do shadcn/ui
- Variantes de Button via `class-variance-authority`.
- Componentes minimalistas seguindo convenções de acessibilidade.
