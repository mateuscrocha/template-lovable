# Deployment

## Docker
- Build: `docker build -t lovable-boilerplate .`
- Run: `docker run -p 8080:80 lovable-boilerplate`

## EasyPanel
- Configure um app Docker apontando para este repositório.
- Defina a porta 80 do container.
- Habilite restart policy.

## Variáveis
- SPA estática: sem variáveis obrigatórias por padrão.
- Use `import.meta.env` para futuras configurações.

## CDN
- Sirva `dist/` por CDN para otimizar latência.
- Cache agressivo para `*.js`, `*.css`, imagens.
