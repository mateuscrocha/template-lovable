export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
        <span>© {new Date().getFullYear()} Lovable Boilerplate</span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100">Política</a>
          <a href="#" className="hover:text-gray-900 dark:hover:text-gray-100">Contato</a>
        </div>
      </div>
    </footer>
  )
}

