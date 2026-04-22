'use client'

import { ArrowRight, Calendar } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-flow-black relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(17,163,181,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(17,163,181,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />
      <div className="absolute top-0 left-1/4 w-[400px] h-[400px] bg-flow-teal/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-flow-teal-light/5 rounded-full blur-[80px]" />
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-flow-teal mb-6">
            <Calendar className="w-5 h-5" />
            <span className="font-display">Limited client capacity</span>
          </span>
          
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
            Ready for a growth engine<br />
            <span className="text-gradient">that actually works?</span>
          </h2>
          
          <p className="text-flow-muted text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Let&apos;s audit your current setup and see if Success Flow is the right fit. 
            No pitch. No pressure. Just a real conversation about your growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://calendly.com/lola-aligned-systems/success-flow-discovery"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-flow-teal text-flow-black font-display font-semibold rounded-lg hover:bg-flow-teal-light transition-all duration-300"
            >
              Book a discovery call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="mailto:lola@aligned-systems.ai"
              className="inline-flex items-center justify-center px-8 py-4 bg-flow-steel text-flow-cream font-display font-semibold rounded-lg border border-flow-steel hover:border-flow-teal/50 transition-all duration-300"
            >
              Email us instead
            </a>
          </div>
          
          <p className="text-flow-muted text-sm mt-8">
            Response time: Same day, always within 24 hours
          </p>
        </div>
      </div>
    </section>
  )
}
