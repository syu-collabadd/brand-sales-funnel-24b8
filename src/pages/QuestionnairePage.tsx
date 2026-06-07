import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { GoldButton } from '../components/GoldButton'
import { saveLead } from '../lib/supabase'

const STEPS = 5

type FormData = {
  name: string
  email: string
  business_type: string
  revenue_range: string
  biggest_challenge: string
  goals: string
}

const INITIAL: FormData = {
  name: '',
  email: '',
  business_type: '',
  revenue_range: '',
  biggest_challenge: '',
  goals: '',
}

const businessTypes = [
  'Coaching / Consulting',
  'Agency / Freelance',
  'SaaS / Tech',
  'E-commerce / Product',
  'Content Creator',
  'Other',
]

const revenueRanges = [
  'Pre-revenue (just starting)',
  '$1k – $5k/mo',
  '$5k – $15k/mo',
  '$15k – $50k/mo',
  '$50k+/mo',
]

const challenges = [
  'Not enough leads / visibility',
  'Low conversion rate',
  'Charging too little / positioning',
  'Inconsistent revenue',
  'Scaling past my own time',
  'Building authority & trust',
]

export function QuestionnairePage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState<FormData>(INITIAL)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const progress = (step / STEPS) * 100

  function set<K extends keyof FormData>(key: K, value: string) {
    setForm(f => ({ ...f, [key]: value }))
    setError('')
  }

  function validate(): boolean {
    if (step === 1 && !form.name.trim()) { setError('Please enter your name.'); return false }
    if (step === 2 && (!form.email.trim() || !form.email.includes('@'))) { setError('Please enter a valid email.'); return false }
    if (step === 3 && !form.business_type) { setError('Please select a business type.'); return false }
    if (step === 4 && !form.revenue_range) { setError('Please select your revenue range.'); return false }
    if (step === 5 && !form.biggest_challenge) { setError('Please select your biggest challenge.'); return false }
    return true
  }

  async function next() {
    if (!validate()) return
    if (step < STEPS) {
      setStep(s => s + 1)
    } else {
      await submit()
    }
  }

  async function submit() {
    setSubmitting(true)
    try {
      const leadId = await saveLead({
        name: form.name,
        email: form.email,
        business_type: form.business_type,
        revenue_range: form.revenue_range,
        biggest_challenge: form.biggest_challenge,
        goals: form.goals,
        booked_slot: null,
      })
      navigate('/booking', { state: { form, leadId } })
    } catch (e) {
      console.error(e)
      navigate('/booking', { state: { form, leadId: null } })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-near-black text-white flex flex-col">
      {/* Back to landing */}
      <div className="px-6 pt-6">
        <button
          onClick={() => navigate('/')}
          className="text-white/40 hover:text-white/80 text-sm transition-colors flex items-center gap-1"
        >
          ← Back
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-8">
            <span className="text-gold text-sm font-medium tracking-widest uppercase">Application</span>
            <h1 className="text-2xl sm:text-3xl font-black mt-2">Tell Me About You</h1>
            <p className="text-white/50 text-sm mt-1">Step {step} of {STEPS}</p>
          </div>

          {/* Progress bar */}
          <div className="w-full bg-surface rounded-full h-1.5 mb-10 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold to-gold-light rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step content */}
          <div className="bg-surface border border-white/8 rounded-2xl p-6 sm:p-8 min-h-[280px] flex flex-col justify-between">
            <div className="flex-1">
              {step === 1 && (
                <StepWrapper label="What's your name?" sublabel="Let's start with the basics.">
                  <input
                    autoFocus
                    type="text"
                    placeholder="Your full name"
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && next()}
                    className="w-full bg-surface-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold/60 transition-colors"
                  />
                </StepWrapper>
              )}

              {step === 2 && (
                <StepWrapper label="What's your email?" sublabel="I'll send you the call details here.">
                  <input
                    autoFocus
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && next()}
                    className="w-full bg-surface-2 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-white/30 focus:outline-none focus:border-gold/60 transition-colors"
                  />
                </StepWrapper>
              )}

              {step === 3 && (
                <StepWrapper label="What type of business do you run?" sublabel="Select the option that best describes you.">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {businessTypes.map(bt => (
                      <button
                        key={bt}
                        onClick={() => set('business_type', bt)}
                        className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all duration-150 ${
                          form.business_type === bt
                            ? 'border-gold bg-gold/10 text-gold'
                            : 'border-white/10 bg-surface-2 text-white/70 hover:border-white/30'
                        }`}
                      >
                        {bt}
                      </button>
                    ))}
                  </div>
                </StepWrapper>
              )}

              {step === 4 && (
                <StepWrapper label="What's your current monthly revenue?" sublabel="Be honest — this helps me give the right advice.">
                  <div className="flex flex-col gap-3">
                    {revenueRanges.map(r => (
                      <button
                        key={r}
                        onClick={() => set('revenue_range', r)}
                        className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all duration-150 ${
                          form.revenue_range === r
                            ? 'border-gold bg-gold/10 text-gold'
                            : 'border-white/10 bg-surface-2 text-white/70 hover:border-white/30'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </StepWrapper>
              )}

              {step === 5 && (
                <StepWrapper label="What's your biggest challenge right now?" sublabel="Pick the one that's costing you the most.">
                  <div className="flex flex-col gap-3">
                    {challenges.map(c => (
                      <button
                        key={c}
                        onClick={() => set('biggest_challenge', c)}
                        className={`px-4 py-3 rounded-xl border text-sm font-medium text-left transition-all duration-150 ${
                          form.biggest_challenge === c
                            ? 'border-gold bg-gold/10 text-gold'
                            : 'border-white/10 bg-surface-2 text-white/70 hover:border-white/30'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </StepWrapper>
              )}
            </div>

            {error && (
              <p className="text-red-400 text-sm mt-4">{error}</p>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8">
              {step > 1 ? (
                <button
                  onClick={() => setStep(s => s - 1)}
                  className="text-white/40 hover:text-white/80 text-sm transition-colors"
                >
                  ← Back
                </button>
              ) : <div />}

              <GoldButton onClick={next} disabled={submitting}>
                {submitting ? 'Saving…' : step === STEPS ? 'Book My Call →' : 'Continue →'}
              </GoldButton>
            </div>
          </div>

          {/* Trust */}
          <p className="text-center text-white/30 text-xs mt-6">
            🔒 Your information is private and never shared.
          </p>
        </div>
      </div>
    </div>
  )
}

function StepWrapper({ label, sublabel, children }: { label: string; sublabel: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold mb-1">{label}</h2>
      <p className="text-white/50 text-sm mb-6">{sublabel}</p>
      {children}
    </div>
  )
}
