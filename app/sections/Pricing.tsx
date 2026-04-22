'use client'

import { Check, ArrowRight, Rocket } from 'lucide-react'

const tiers = [
  {
    name: 'Launch',
    price: '$15,000',
    description: 'Get moving with AI + Content basics',
    features: [
      '1 custom AI sales agent',
      '20 short-form videos/month',
      'Basic content strategy',
      'Instagram + TikTok posting',
      '60-day performance warranty',
      'Monthly optimization call'
    ],
    cta: 'Start with Launch',
    popular: false
  },
  {
    name: 'Orbit',
    price: '$35,000',
    description: 'Full system for serious growth',
    features: [
      '3 integrated AI agents (sales, support, ops)',
      '40 short-form videos/month',
      'Advanced viral strategy & scripting',
      'YouTube Shorts + Reels included',
      'Dedicated Mac Mini infrastructure',
      'Real-time analytics dashboard',
      'Weekly optimization calls',
      'Priority support (Slack)'
    ],
    cta: 'Choose Orbit',
    popular: true
  },
  {
    name: 'Hyperdrive',
    price: '$75,000+',
    description: 'Enterprise-scale domination',
    features: [
      'Unlimited AI agent ecosystem',
      '60+ videos/month + long-form content',
      'Full-funnel content strategy',
      'Multi-platform ad management',
      'Custom model training',
      'Clustered infrastructure',
      'Quarterly strategy sessions',
      'Dedicated account team'
    ],
    cta: 'Discuss Hyperdrive',
    popular: false
  }
]

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-32 bg-flow-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-flow-teal font-display text-sm tracking-wider uppercase">Investment</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4">
            Clear pricing. Real growth.
          </h2>
          <p className="text-flow-muted text-lg mt-4 max-w-2xl mx-auto">
            Setup fee + monthly retainer. No surprises. No scope creep.
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl p-8 ${
                tier.popular
                  ? 'bg-flow-teal text-flow-black'
                  : 'bg-flow-charcoal border border-flow-steel'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-flow-black text-flow-teal text-sm font-display font-semibold">
                    <Rocket className="w-4 h-4" />
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className={`font-display text-xl font-semibold mb-2 ${tier.popular ? 'text-flow-black' : 'text-flow-cream'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm ${tier.popular ? 'text-flow-black/70' : 'text-flow-muted'}`}>
                  {tier.description}
                </p>
              </div>
              
              <div className="mb-8">
                <span className={`font-display text-4xl font-bold ${tier.popular ? 'text-flow-black' : 'text-flow-cream'}`}>
                  {tier.price}
                </span>
                <span className={tier.popular ? 'text-flow-black/70' : 'text-flow-muted'}>
                  {' '}+ monthly
                </span>
              </div>
              
              <ul className="space-y-4 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${tier.popular ? 'text-flow-black' : 'text-flow-teal'}`} />
                    <span className={tier.popular ? 'text-flow-black/90' : 'text-flow-cream'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              
              <a
                href="#contact"
                className={`group w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-display font-semibold transition-all duration-300 ${
                  tier.popular
                    ? 'bg-flow-black text-flow-teal hover:bg-flow-graphite'
                    : 'bg-flow-teal text-flow-black hover:bg-flow-teal-light'
                }`}
              >
                {tier.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-flow-muted">
            Monthly retainer: $3,500 (Launch) / $7,500 (Orbit) / Custom (Hyperdrive)
          </p>
          <p className="text-flow-muted text-sm mt-2">
            Covers content production, AI hosting, monitoring, and continuous optimization.
          </p>
        </div>
      </div>
    </section>
  )
}
