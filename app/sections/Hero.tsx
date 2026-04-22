'use client'

import { ArrowRight, Rocket } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(17,163,181,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(17,163,181,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      
      {/* Gradient Orb */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-flow-teal/10 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Logo */}
        <div className="animate-fade-in-up mb-8" style={{ animationDelay: '0ms' }}>
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-flow-teal/10 border border-flow-teal/30 mb-6">
            <Rocket className="w-10 h-10 text-flow-teal animate-float" />
          </div>
        </div>

        <div className="animate-fade-in-up" style={{ animationDelay: '100ms' }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-flow-steel border border-flow-teal/30 text-flow-teal text-sm mb-8">
            <span>Aligned Systems × Enovativ</span>
          </div>
        </div>
        
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
          <span className="text-gradient">Success Flow</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-flow-muted max-w-3xl mx-auto mb-4 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
          AI that sells. Content that converts.
        </p>
        
        <p className="text-flow-teal text-lg mb-12 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
          The complete growth engine for ambitious brands.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up" style={{ animationDelay: '500ms' }}>
          <a
            href="#pricing"
            className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-flow-teal text-flow-black font-display font-semibold rounded-lg hover:bg-flow-teal-light transition-all duration-300"
          >
            Launch your growth
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center px-8 py-4 bg-flow-steel text-flow-cream font-display font-semibold rounded-lg border border-flow-steel hover:border-flow-teal/50 transition-all duration-300"
          >
            See the system
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fade-in flex flex-col items-center gap-2" style={{ animationDelay: '800ms', animationFillMode: 'forwards' }}>
        <span className="text-flow-muted text-sm">Scroll to explore</span>
        <div className="w-6 h-10 border-2 border-flow-steel rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-1.5 bg-flow-teal rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  )
}
