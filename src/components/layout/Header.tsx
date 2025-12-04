import { Rocket } from 'lucide-react'

export default function Header() {
  return (
    <header className="w-full border-b border-gray-200 dark:border-neutral-800 bg-white/70 dark:bg-neutral-900/70 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Rocket className="h-5 w-5 text-blue-600" aria-hidden="true" />
          <span className="font-semibold">Lovable Boilerplate</span>
        </div>
      </div>
    </header>
  )
}

