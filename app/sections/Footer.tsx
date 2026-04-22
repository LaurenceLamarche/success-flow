'use client'

import { Rocket } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="py-12 bg-flow-charcoal border-t border-flow-steel">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-flow-teal/10 flex items-center justify-center">
              <Rocket className="w-5 h-5 text-flow-teal" />
            </div>
            <div>
              <span className="font-display font-bold text-flow-cream">Success Flow</span>
              <span className="text-flow-muted text-sm ml-2">by Aligned Systems × Enovativ</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8 text-flow-muted text-sm">
            <a href="mailto:lola@aligned-systems.ai" className="hover:text-flow-teal transition-colors">
              lola@aligned-systems.ai
            </a>
            <span>•</span>
            <a href="https://www.enovativ.ca" target="_blank" rel="noopener noreferrer" className="hover:text-flow-teal transition-colors">
              enovativ.ca
            </a>
          </div>
          
          <div className="text-flow-muted text-sm">
            © 2026 Success Flow
          </div>
        </div>
      </div>
    </footer>
  )
}
