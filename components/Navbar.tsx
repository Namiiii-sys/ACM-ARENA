import { Github, Instagram, Linkedin, Twitter } from 'lucide-react'
import { Button } from './ui/button'

interface NavbarProps {
  activeGame: string
  onGameChange: (game: string) => void
}

export function Navbar({ activeGame, onGameChange }: NavbarProps) {
  const games = [
    { id: 'cypher', name: 'Cypher Quest', icon: '🧩' },
    { id: 'emoji', name: 'Emoji Tech', icon: '😀' },
    { id: 'codebreaker', name: 'Code Breaker', icon: '🔓' }
  ]

  const socialLinks = [
    { icon: Github, href: 'https://github.com/acm', label: 'GitHub' },
    { icon: Twitter, href: 'https://twitter.com/acm', label: 'Twitter' },
    { icon: Instagram, href: 'https://instagram.com/acm', label: 'Instagram' },
    { icon: Linkedin, href: 'https://linkedin.com/company/acm', label: 'LinkedIn' }
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-slate-800/50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* ACM Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-lg bg-slate-700 border border-slate-600 flex items-center justify-center">
              <span className="font-bold text-slate-100">ACM</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-100">Game Arena</h1>
              <p className="text-sm text-slate-400">Real-time Gaming Platform</p>
            </div>
          </div>

          {/* Game Navigation */}
          <div className="flex items-center space-x-2">
            {games.map((game) => (
              <Button
                key={game.id}
                variant={activeGame === game.id ? "default" : "ghost"}
                onClick={() => onGameChange(game.id)}
                className={`${
                  activeGame === game.id
                    ? 'bg-slate-700 hover:bg-slate-600 text-slate-100 border border-slate-600'
                    : 'text-slate-300 hover:text-slate-100 hover:bg-slate-800/50'
                } backdrop-blur-sm transition-all duration-300`}
              >
                <span className="mr-2">{game.icon}</span>
                {game.name}
              </Button>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}