import { useNavigate } from 'react-router-dom'
import { GoldButton } from '../components/GoldButton'

export function LandingPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-near-black text-white">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 bg-near-black/80 backdrop-blur-md border-b border-white/5">
        <span className="text-gradient-gold font-bold text-lg tracking-tight">YOUR BRAND</span>
        <GoldButton size="sm" onClick={() => navigate('/questionnaire')}>
          Apply Now
        </GoldButton>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-12 px-6 max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="text-gold text-sm font-medium tracking-wide">Limited Spots Available</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6 tracking-tight">
          Stop Guessing.<br />
          <span className="text-gradient-gold">Start Scaling.</span>
        </h1>

        <p className="text-white/70 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto mb-10">
          Watch the short video below to see exactly how I help ambitious entrepreneurs
          build a personal brand that attracts premium clients on autopilot — without
          chasing leads or cold outreach.
        </p>

        {/* Video Player */}
        <div className="relative rounded-2xl overflow-hidden mb-10 bg-surface border border-white/10 shadow-2xl">
          <div className="aspect-video w-full">
            {/* Replace src with your actual video URL or YouTube embed */}
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1&showinfo=0"
              title="VSL Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          {/* Gold shimmer border */}
          <div className="absolute inset-0 rounded-2xl pointer-events-none ring-1 ring-inset ring-gold/20" />
        </div>

        {/* CTA block */}
        <div className="flex flex-col items-center gap-4">
          <GoldButton size="lg" onClick={() => navigate('/questionnaire')}>
            Apply for a Strategy Call →
          </GoldButton>
          <p className="text-white/40 text-sm">Takes 2 minutes · No commitment required</p>
        </div>
      </section>

      {/* Social proof strip */}
      <section className="py-10 border-y border-white/5 bg-surface/40">
        <div className="max-w-4xl mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16">
          {[
            { num: '200+', label: 'Clients Scaled' },
            { num: '$50M+', label: 'Revenue Generated' },
            { num: '4.9★', label: 'Average Rating' },
            { num: '3×', label: 'Avg. ROI in 90 Days' },
          ].map(({ num, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-black text-gradient-gold">{num}</div>
              <div className="text-white/50 text-sm mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Value props */}
      <section className="py-16 px-6 max-w-4xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-10">
          What You'll Walk Away With
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: '🎯',
              title: 'Laser-Focused Strategy',
              body: 'A clear 90-day roadmap tailored to your brand, audience, and revenue goals.',
            },
            {
              icon: '⚡',
              title: 'Conversion Systems',
              body: 'Funnels, scripts, and automations that turn followers into paying clients.',
            },
            {
              icon: '🏆',
              title: 'Premium Positioning',
              body: 'Messaging that commands premium prices and filters out time-wasters.',
            },
          ].map(({ icon, title, body }) => (
            <div
              key={title}
              className="bg-surface border border-white/8 rounded-2xl p-6 hover:border-gold/30 transition-colors duration-200"
            >
              <div className="text-3xl mb-3">{icon}</div>
              <h3 className="font-bold text-lg mb-2">{title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-12 px-6 bg-surface/30 border-y border-white/5">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Real Results, Real People</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                quote: "Within 60 days I went from $8k/mo to $27k/mo. The positioning work alone was worth 10x the investment.",
                author: 'Sarah K.',
                role: 'Business Coach',
              },
              {
                quote: "Finally a strategy that doesn't feel like guesswork. My DMs are full of qualified leads every single week.",
                author: 'Marcus T.',
                role: 'SaaS Founder',
              },
            ].map(({ quote, author, role }) => (
              <div key={author} className="bg-surface-2 rounded-2xl p-6 border border-white/8">
                <div className="text-gold mb-3">★★★★★</div>
                <p className="text-white/80 italic leading-relaxed mb-4">"{quote}"</p>
                <div>
                  <div className="font-semibold text-sm">{author}</div>
                  <div className="text-white/40 text-xs">{role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-black mb-4">
            Ready to <span className="text-gradient-gold">10× Your Brand?</span>
          </h2>
          <p className="text-white/60 mb-8">
            Spots fill up fast. Apply now to check if you qualify for a free strategy session.
          </p>
          <GoldButton size="lg" onClick={() => navigate('/questionnaire')}>
            Apply for Your Free Strategy Call →
          </GoldButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6 text-center text-white/30 text-sm">
        © {new Date().getFullYear()} Your Brand. All rights reserved.
      </footer>
    </div>
  )
}
