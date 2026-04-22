'use client'

import { Bot, Video } from 'lucide-react'

export default function Partners() {
  return (
    <section className="py-16 bg-flow-charcoal border-y border-flow-steel">
      <div className="max-w-6xl mx-auto px-6">
        <p className="text-center text-flow-muted text-sm mb-8 tracking-wider uppercase">Powered by two specialist teams</p>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Aligned Systems */}
          <div className="flex items-center gap-6 p-6 rounded-2xl bg-flow-graphite border border-flow-steel">
            <div className="w-14 h-14 rounded-xl bg-flow-teal/10 flex items-center justify-center shrink-0">
              <Bot className="w-7 h-7 text-flow-teal" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">Aligned Systems</h3>
              <p className="text-flow-muted">Custom AI agents that handle sales, support, and operations 24/7</p>
            </div>
          </div>
          
          {/* Enovativ */}
          <div className="flex items-center gap-6 p-6 rounded-2xl bg-flow-graphite border border-flow-steel">
            <div className="w-14 h-14 rounded-xl bg-flow-teal/10 flex items-center justify-center shrink-0">
              <Video className="w-7 h-7 text-flow-teal" />
            </div>
            <div>
              <h3 className="font-display text-xl font-semibold">Enovativ</h3>
              <p className="text-flow-muted">Viral short-form content that builds audience and drives conversions</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
