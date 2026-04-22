'use client'

import { Clock, Users, TrendingDown } from 'lucide-react'

const problems = [
  {
    icon: Clock,
    title: 'You are the bottleneck',
    description: 'Answering DMs at midnight. Creating content between meetings. Your growth is capped by your personal hours.'
  },
  {
    icon: Users,
    title: 'Attention is expensive',
    description: 'Paid ads costs are rising. Organic reach is dead. Content that doesn\'t hit, disappears. No system = no scale.'
  },
  {
    icon: TrendingDown,
    title: 'Tools don\'t talk to each other',
    description: 'A chatbot here. A video editor there. A CRM somewhere else. Nothing connects. Nothing compounds.'
  }
]

export default function Problem() {
  return (
    <section className="py-24 md:py-32 bg-flow-charcoal">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-flow-teal font-display text-sm tracking-wider uppercase">The Problem</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4">
            Growing a brand shouldn&apos;t cost your sanity.
            <br />
            <span className="text-flow-muted">Right now, it does.</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, i) => (
            <div
              key={problem.title}
              className="p-8 rounded-2xl bg-flow-graphite border border-flow-steel hover:border-flow-teal/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-flow-teal/10 flex items-center justify-center mb-6">
                <problem.icon className="w-6 h-6 text-flow-teal" />
              </div>
              <h3 className="font-display text-xl font-semibold mb-3">{problem.title}</h3>
              <p className="text-flow-muted leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
