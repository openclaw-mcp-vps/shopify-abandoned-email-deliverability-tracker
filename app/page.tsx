export default function Page() {
  const faqs = [
    {
      q: 'Which email providers are supported?',
      a: 'We integrate with SendGrid, Postmark, and Klaviyo to pull deliverability metrics directly from your existing setup.'
    },
    {
      q: 'How does it connect to my Shopify store?',
      a: 'You install a lightweight Shopify webhook in minutes. No code changes required — just authorize the app and we handle the rest.'
    },
    {
      q: 'What if my emails are already going to spam?',
      a: 'That\'s exactly what we diagnose. We check SPF, DKIM, DMARC, and domain reputation, then give you a step-by-step fix list.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          For Shopify Stores · $15/mo
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Track Why Abandoned Cart Emails{' '}
          <span className="text-[#58a6ff]">Aren&apos;t Reaching Customers</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Monitor bounce rates, spam folder placement, and domain reputation for your abandoned cart campaigns — then get actionable fixes before revenue slips away.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Tracking — $15/mo
        </a>
        <p className="mt-4 text-xs text-[#484f58]">No credit card required for 7-day trial · Cancel anytime</p>

        {/* Stats row */}
        <div className="mt-16 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl bg-[#161b22] p-6">
          {[['~21%', 'Avg. emails land in spam'], ['3.4×', 'Revenue lift after fixes'], ['< 5 min', 'Setup time']].map(([val, label]) => (
            <div key={label}>
              <div className="text-2xl font-bold text-[#58a6ff]">{val}</div>
              <div className="text-xs text-[#8b949e] mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-xl bg-[#161b22] p-8 text-center">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] text-sm mb-6">/month · billed monthly</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              'Unlimited Shopify stores',
              'Real-time deliverability dashboard',
              'Bounce & spam rate alerts',
              'SPF / DKIM / DMARC checker',
              'Domain reputation monitoring',
              'Weekly fix recommendations',
              'SendGrid, Postmark & Klaviyo'
            ].map(f => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff]">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-lg bg-[#161b22] p-5">
              <div className="font-semibold text-white mb-2">{q}</div>
              <div className="text-sm text-[#8b949e]">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} Deliverability Tracker · Built for Shopify store owners
      </footer>
    </main>
  )
}
