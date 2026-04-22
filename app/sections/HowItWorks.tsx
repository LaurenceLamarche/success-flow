'use client'

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We audit your current systems, content, and sales process. What&apos;s working? What&apos;s bleeding money? Where&apos;s the leverage?'
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Custom AI architecture + content calendar designed together. Your agent will know your brand voice because it&apos;s trained on your actual content.'
  },
  {
    number: '03',
    title: 'Build',
    description: 'AI agents deployed on dedicated hardware. Content production begins. Everything tested before launch.'
  },
  {
    number: '04',
    title: 'Launch & Scale',
    description: 'Content goes live. AI starts handling inbound. We optimize weekly based on real performance data. You watch the metrics climb.'
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-flow-charcoal">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-flow-teal font-display text-sm tracking-wider uppercase">How It Works</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4">
            From zero to growth engine in 30 days
          </h2>
        </div>
        
        <div className="space-y-0">
          {steps.map((step) => (
            <div
              key={step.number}
              className="relative flex gap-8 py-8 border-b border-flow-steel last:border-b-0"
            >
              <div className="shrink-0 w-16">
                <span className="font-display text-4xl font-bold text-flow-teal/30">{step.number}</span>
              </div>
              <div className="flex-1 pt-2">
                <h3 className="font-display text-2xl font-semibold mb-2">{step.title}</h3>
                <p className="text-flow-muted text-lg leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
