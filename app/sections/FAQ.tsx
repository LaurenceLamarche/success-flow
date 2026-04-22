'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What exactly do I get with Success Flow?',
    answer: 'You get two integrated services: (1) Custom AI agents from Aligned Systems that handle your DMs, qualify leads, book calls, and close sales automatically. (2) Viral short-form content from Enovativ — 20-60 videos per month, scripted, shot, edited, and posted strategically. These systems work together: content drives traffic, AI converts it.'
  },
  {
    question: 'Who handles what?',
    answer: 'Aligned Systems builds and manages your AI agents, infrastructure, and automations. Enovativ handles all content strategy, scripting, production, and posting. You get one point of contact for the joint project, but two expert teams executing.'
  },
  {
    question: 'How fast will I see results?',
    answer: 'Content typically starts performing within 2-4 weeks as we optimize for your audience. AI agents begin handling conversations immediately upon deployment. Most clients see measurable lead volume increases by week 6, with compounding results thereafter.'
  },
  {
    question: 'What if I only need AI or only need content?',
    answer: 'You can work with either team individually — Aligned Systems for custom AI, Enovativ for content. Success Flow is specifically for brands ready to invest in both together for maximum leverage.'
  },
  {
    question: 'Do I own the AI and content?',
    answer: 'Absolutely. You own all deliverables — the AI code, trained models, all video files, scripts, and posting strategy. We commit to making you self-sufficient, though most clients stay for the ongoing optimization.'
  },
  {
    question: 'What platforms do you support?',
    answer: 'AI agents work with Instagram, Facebook, WhatsApp, your website chat, email, and SMS. Content is optimized for Instagram Reels, TikTok, and YouTube Shorts. We can expand scope based on where your audience lives.'
  },
  {
    question: 'Is this for e-commerce, service businesses, or both?',
    answer: 'Both. We customize the AI workflow and content strategy for your specific business model — whether you&apos;re selling products, services, courses, or high-ticket consulting.'
  },
  {
    question: 'Why is the minimum $15K?',
    answer: 'Because partial solutions don&apos;t compound. Cheap chatbots fail. Inconsistent content flops. Success Flow is for brands serious enough to invest in a complete, integrated growth system. The ROI typically pays back within 60-90 days for qualified businesses.'
  }
]

function FAQItem({ faq, isOpen, onClick }: { faq: typeof faqs[0], isOpen: boolean, onClick: () => void }) {
  return (
    <div className="border-b border-flow-steel last:border-b-0">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between py-6 text-left"
      >
        <span className="font-display text-lg font-semibold pr-8">{faq.question}</span>
        <ChevronDown className={`w-5 h-5 text-flow-teal shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
        <p className="pb-6 text-flow-muted leading-relaxed">{faq.answer}</p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-24 md:py-32 bg-flow-charcoal">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-flow-teal font-display text-sm tracking-wider uppercase">FAQ</span>
          <h2 className="font-display text-3xl md:text-5xl font-bold mt-4">
            Questions? Answered.
          </h2>
        </div>
        
        <div className="bg-flow-graphite rounded-2xl p-8 border border-flow-steel">
          {faqs.map((faq, i) => (
            <FAQItem
              key={i}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
