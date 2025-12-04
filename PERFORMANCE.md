# Performance

## Otimizações Web
- Importe apenas o necessário (code splitting quando adequado).
- Use imagens otimizadas e cacheadas.

## Vite
- Build `vite build` gera bundles otimizados.
- Configure `base` se publicar em subpath.

## Lazy-loading
- Componentes pesados carregados sob demanda.
- Deferir assets não críticos.

## Cache
- Nginx com cache básico para `js/css/img`.
- CDN recomendado para produção.
