import { Rocket } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function Home() {
  return (
    <main className="app-container">
      <div className="flex items-center gap-3 mb-6">
        <Rocket className="h-8 w-8 text-blue-600" aria-hidden="true" />
        <h1 className="app-title">Projeto base Lovable</h1>
      </div>
      <p className="app-subtitle mb-8">
        SPA estática construída com React + TypeScript, Vite, Tailwind CSS, shadcn/ui e lucide-react.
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
              Stack padrão do Lovable
            </CardTitle>
            <CardDescription>
              Base técnica pronta para evoluir: UI consistente, responsiva e performática.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="list-disc pl-6 space-y-1 text-sm">
              <li>React + TypeScript com Vite</li>
              <li>Tailwind CSS com utilitários personalizados</li>
              <li>Componentes shadcn/ui (Button, Card)</li>
              <li>Ícones lucide-react</li>
              <li>Build estático pronto para Nginx em Docker</li>
            </ul>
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
  )
}
