import { useState, useMemo } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { GoldButton } from '../components/GoldButton'
import { updateLeadSlot } from '../lib/supabase'

type FormData = {
  name: string
  email: string
  business_type: string
  revenue_range: string
  biggest_challenge: string
  goals: string
}

type Slot = {
  date: Date
  time: string
  label: string
  full: string
}

const TIME_SLOTS = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM']

function getWeekDays(base: Date): Date[] {
  const days: Date[] = []
  const start = new Date(base)
  // Start from Monday of this week
  const day = start.getDay()
  const diff = day === 0 ? -6 : 1 - day
  start.setDate(start.getDate() + diff)
  for (let i = 0; i < 5; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    days.push(d)
  }
  return days
}

function fmt(d: Date) {
  return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function fmtFull(d: Date, time: string) {
  return `${d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at ${time}`
}

// Deterministically mark some slots as available (avoids randomness)
function isAvailable(dateIndex: number, timeIndex: number): boolean {
  const pattern = [
    [true, false, true, true, false, true],
    [false, true, true, false, true, false],
    [true, true, false, true, true, false],
    [false, true, true, false, true, true],
    [true, false, true, true, false, true],
  ]
  return pattern[dateIndex % 5]?.[timeIndex % 6] ?? true
}

export function BookingPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as { form?: FormData; leadId?: string | null } | undefined
  const form = state?.form
  const leadId = state?.leadId

  const today = useMemo(() => new Date(), [])
  const [weekOffset, setWeekOffset] = useState(0)
  const [selected, setSelected] = useState<Slot | null>(null)
  const [confirmed, setConfirmed] = useState(false)
  const [booking, setBooking] = useState(false)

  const weekBase = useMemo(() => {
    const d = new Date(today)
    d.setDate(d.getDate() + weekOffset * 7)
    return d
  }, [today, weekOffset])

  const days = useMemo(() => getWeekDays(weekBase), [weekBase])

  async function confirmBooking() {
    if (!selected) return
    setBooking(true)
    if (leadId) {
      await updateLeadSlot(leadId, selected.full)
    }
    setBooking(false)
    setConfirmed(true)
  }

  if (confirmed && selected) {
    return (
      <div className="min-h-screen bg-near-black text-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          {/* Success icon */}
          <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/40 flex items-center justify-center mx-auto mb-6">
            <svg className="w-9 h-9 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <span className="text-gold text-sm font-medium tracking-widest uppercase">Booking Confirmed</span>
          <h1 className="text-3xl font-black mt-2 mb-3">You're on the calendar!</h1>

          <div className="bg-surface border border-white/8 rounded-2xl p-6 mt-6 text-left">
            <div className="space-y-3 text-sm">
              {form?.name && (
                <div className="flex justify-between">
                  <span className="text-white/50">Name</span>
                  <span className="font-medium">{form.name}</span>
                </div>
              )}
              {form?.email && (
                <div className="flex justify-between">
                  <span className="text-white/50">Email</span>
                  <span className="font-medium">{form.email}</span>
                </div>
              )}
              <div className="border-t border-white/8 pt-3">
                <div className="flex justify-between">
                  <span className="text-white/50">Session</span>
                  <span className="font-medium text-right max-w-[200px]">{selected.full}</span>
                </div>
              </div>
              <div className="flex justify-between">
                <span className="text-white/50">Duration</span>
                <span className="font-medium">45 minutes</span>
              </div>
            </div>
          </div>

          <p className="text-white/50 text-sm mt-6 leading-relaxed">
            A calendar invite has been sent to <span className="text-white">{form?.email ?? 'your email'}</span>.
            Check your inbox for the Zoom link.
          </p>

          <button
            onClick={() => navigate('/')}
            className="mt-8 text-white/40 hover:text-white/80 text-sm transition-colors"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-near-black text-white pb-20">
      {/* Back */}
      <div className="px-6 pt-6">
        <button
          onClick={() => navigate('/questionnaire')}
          className="text-white/40 hover:text-white/80 text-sm transition-colors flex items-center gap-1"
        >
          ← Back
        </button>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        {/* Header */}
        <div className="text-center mb-10">
          <span className="text-gold text-sm font-medium tracking-widest uppercase">Step 3 of 3</span>
          <h1 className="text-2xl sm:text-3xl font-black mt-2">Pick Your Strategy Call Slot</h1>
          <p className="text-white/50 text-sm mt-2">All sessions are 45 minutes via Zoom.</p>
        </div>

        {/* Week navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setWeekOffset(o => Math.max(0, o - 1))}
            disabled={weekOffset === 0}
            className="text-white/40 hover:text-white/80 disabled:opacity-20 transition-colors px-3 py-1"
          >
            ‹ Prev
          </button>
          <span className="text-sm font-medium text-white/70">
            {fmt(days[0])} – {fmt(days[4])}
          </span>
          <button
            onClick={() => setWeekOffset(o => Math.min(4, o + 1))}
            disabled={weekOffset === 4}
            className="text-white/40 hover:text-white/80 disabled:opacity-20 transition-colors px-3 py-1"
          >
            Next ›
          </button>
        </div>

        {/* Calendar grid */}
        <div className="bg-surface border border-white/8 rounded-2xl overflow-hidden">
          {/* Day headers */}
          <div className="grid grid-cols-5 border-b border-white/8">
            {days.map(day => (
              <div key={day.toISOString()} className="py-3 text-center">
                <div className="text-white/40 text-xs uppercase tracking-wide">
                  {day.toLocaleDateString('en-US', { weekday: 'short' })}
                </div>
                <div className="text-white font-semibold text-sm mt-0.5">
                  {day.getDate()}
                </div>
              </div>
            ))}
          </div>

          {/* Time slots */}
          {TIME_SLOTS.map((time, ti) => (
            <div key={time} className="grid grid-cols-5 border-b border-white/5 last:border-0">
              {days.map((day, di) => {
                const avail = isAvailable(di, ti)
                const slotKey = `${day.toISOString()}-${time}`
                const isSelected = selected?.full === fmtFull(day, time)

                return (
                  <div key={slotKey} className="p-1.5 flex items-center justify-center min-h-[52px]">
                    {avail ? (
                      <button
                        onClick={() =>
                          setSelected({
                            date: day,
                            time,
                            label: `${fmt(day)}, ${time}`,
                            full: fmtFull(day, time),
                          })
                        }
                        className={`w-full py-2 rounded-lg text-xs font-medium transition-all duration-150 ${
                          isSelected
                            ? 'bg-gold text-near-black glow-gold-sm'
                            : 'bg-surface-2 text-white/70 hover:bg-gold/20 hover:text-gold border border-white/8 hover:border-gold/40'
                        }`}
                      >
                        {time}
                      </button>
                    ) : (
                      <div className="w-full py-2 rounded-lg text-xs text-white/15 text-center select-none">
                        —
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* Selected slot + confirm */}
        {selected && (
          <div className="mt-8 bg-surface border border-gold/30 rounded-2xl p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="text-gold text-xs font-medium tracking-widest uppercase mb-1">Selected</div>
                <div className="font-bold text-lg">{selected.full}</div>
                <div className="text-white/50 text-sm mt-0.5">45-minute Strategy Call · Zoom</div>

                {/* Pre-filled details */}
                {(form?.name || form?.email) && (
                  <div className="mt-3 space-y-1 text-sm">
                    {form?.name && (
                      <div className="flex gap-2 text-white/60">
                        <span className="text-white/30">Name:</span>
                        <span>{form.name}</span>
                      </div>
                    )}
                    {form?.email && (
                      <div className="flex gap-2 text-white/60">
                        <span className="text-white/30">Email:</span>
                        <span>{form.email}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              <GoldButton onClick={confirmBooking} disabled={booking} size="lg">
                {booking ? 'Confirming…' : 'Confirm Booking →'}
              </GoldButton>
            </div>
          </div>
        )}

        <p className="text-center text-white/30 text-xs mt-8">
          Need a different time? Reply to your confirmation email and we'll sort it out.
        </p>
      </div>
    </div>
  )
}
