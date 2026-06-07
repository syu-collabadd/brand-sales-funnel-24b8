import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null

export type Lead = {
  id?: string
  name: string
  email: string
  business_type: string
  revenue_range: string
  biggest_challenge: string
  goals: string
  booked_slot?: string | null
  created_at?: string
}

export async function saveLead(lead: Omit<Lead, 'id' | 'created_at'>): Promise<string | null> {
  if (!supabase) return null
  const { data, error } = await supabase
    .from('leads')
    .insert(lead)
    .select('id')
    .single()
  if (error) {
    console.error('Supabase error:', error)
    return null
  }
  return data?.id ?? null
}

export async function updateLeadSlot(id: string, booked_slot: string): Promise<void> {
  if (!supabase) return
  await supabase.from('leads').update({ booked_slot }).eq('id', id)
}
