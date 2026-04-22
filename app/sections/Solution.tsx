'use client'

import { Bot, Video, Zap, BarChart3 } from 'lucide-react'

const features = [
  {
    icon: Bot,
    title: 'AI Agents That Sell',
    description: 'Custom-built AI that handles DMs, qualifies leads, books calls, and closes deals — while you sleep.'
  },
  {
    icon: Video,
    title: 'Content That Converts',
    description: '30-50 short-form videos per month, scripted for virality, edited for your brand, posted with strategy.'
  },
  {
    icon: Zap,
    title: 'Fully Integrated',
    description: 'Your AI knows your content calendar. Your content drives traffic to your AI. One system, not scattered tools.'
  },
  {
    icon: BarChart3,
    title: 'Built to Scale',
    description: 'Dedicated hardware, managed infrastructure, monthly optimization. We grow with you, not against you.'
  }
]

export default function Solution() {
  return (
    <section className="py-24 md:py-32 bg-flow-black">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-flow-teal font-display text-sm tracking-wider uppercase">The Solution</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4">
            One system. Infinite leverage.
          </h2>
          <p className="text-flow-muted text-lg mt-4 max-w-2xl mx-auto">
            Success Flow combines automated sales with viral content — the two engines every modern brand needs.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-flow-charcoal border border-flow-steel hover:border-flow-teal/40 hover:bg-flow-graphite transition-all duration-300"
            >
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-xl bg-flow-teal/10 flex items-center justify-center shrink-0 group-hover:bg-flow-teal/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-flow-teal" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-flow-muted leading-relaxed">{feature.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
