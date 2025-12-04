import { Rocket, Shield, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Landing() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 w-full border-b border-gray-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Rocket className="h-5 w-5 text-blue-600" aria-hidden="true" />
            <span className="font-semibold">Lovable Starter</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600 dark:text-gray-400">
            <a href="#features" className="hover:text-gray-900 dark:hover:text-gray-100">Features</a>
            <a href="#cta" className="hover:text-gray-900 dark:hover:text-gray-100">Começar</a>
            <a href="#contact" className="hover:text-gray-900 dark:hover:text-gray-100">Contato</a>
          </nav>
          <Button size="sm">Teste agora</Button>
        </div>
      </header>

      <section className="bg-gradient-to-b from-blue-50 to-white dark:from-neutral-900 dark:to-neutral-900">
        <div className="mx-auto max-w-6xl px-4 py-24 md:py-28">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Construa apps incríveis com a stack Lovable
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
              React + TypeScript, Vite, Tailwind, shadcn/ui e lucide-react prontos para produção.
            </p>
            <div className="mt-8 flex gap-3">
              <Button className="">Começar agora</Button>
              <Button variant="secondary">Ver documentação</Button>
            </div>
          </div>
          <div className="mt-10">
            <img
              src={`${import.meta.env.BASE_URL}assets/example.svg`}
              alt="Demonstração de asset público"
              className="h-12"
            />
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">O que você recebe</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Base sólida, performática e escalável para iniciar rápido.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-blue-600" aria-hidden="true" />
                Performance
              </CardTitle>
              <CardDescription>Vite 5 e Tailwind para builds rápidos e CSS eficiente.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Configuração mínima e DX moderna para acelerar seu desenvolvimento.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" aria-hidden="true" />
                Qualidade
              </CardTitle>
              <CardDescription>ESLint, Prettier e EditorConfig já configurados.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">Padrões consistentes para manter o código limpo e sustentável.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-blue-600" aria-hidden="true" />
                Prod-ready
              </CardTitle>
              <CardDescription>Deploy com Docker e Nginx, pronto para produção.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm">SPA estática com fallback para rotas e cache de assets.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section id="cta" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="rounded-xl border border-gray-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-8 md:p-10 flex items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-semibold">Pronto para começar?</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">Use esse boilerplate e foque no que importa: o produto.</p>
          </div>
          <Button size="lg">Criar projeto</Button>
        </div>
      </section>

      <footer id="contact" className="border-t border-gray-200 dark:border-neutral-800">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
          <span>© {new Date().getFullYear()} Lovable Starter</span>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100">Política</a>
            <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

