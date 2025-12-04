import { Rocket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="container section">
        <div className="flex items-center gap-3 mb-6">
          <Rocket className="h-8 w-8 text-blue-600" aria-hidden="true" />
          <h1 className="title">Stack Lovable</h1>
          <Badge className="ml-2">SPA</Badge>
        </div>
        <p className="card-text mb-8">
          React + TypeScript, Vite, Tailwind CSS, shadcn/ui e lucide-react.
        </p>

        <div className="flex gap-3">
          <Button>
            Começar
          </Button>
          <Button variant="secondary">
            Saiba mais
          </Button>
        </div>

        <section className="mt-10">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5 text-blue-600" aria-hidden="true" />
                Boilerplate profissional
              </CardTitle>
              <CardDescription>
                Base técnica pronta para evoluir: UI consistente, responsiva e performática.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-6 space-y-1 text-sm">
                <li>React + TypeScript com Vite</li>
                <li>Tailwind CSS com utilitários personalizados</li>
                <li>Componentes shadcn/ui (Button, Card, Input, Badge)</li>
                <li>Ícones lucide-react</li>
                <li>Build estático com Docker + Nginx</li>
              </ul>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <Input placeholder="Seu e-mail" />
                <Button className="w-full md:w-auto">Assinar novidades</Button>
              </div>
              <div className="mt-6">
                <img
                  src={`${import.meta.env.BASE_URL}assets/example.svg`}
                  alt="Exemplo de asset público"
                  className="h-10"
                />
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  )
}
