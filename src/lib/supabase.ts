import { createClient, type SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey)

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null

export interface ReservationPayload {
  customerName: string
  phone: string
  email?: string | null
  guests: number
  reservationDate: string
  reservationTime: string
  specialRequests?: string | null
}

export interface ReservationRecord {
  id: string
  customer_name: string
  phone: string
  email: string | null
  guests: number
  reservation_date: string
  reservation_time: string
  special_requests: string | null
  status: string
}

export async function getReservationById(id: string): Promise<ReservationRecord | null> {
  if (!supabase) {
    throw new Error('Reservation service is not configured yet.')
  }

  const { data, error } = await supabase.rpc('get_reservation', {
    p_id: id.trim(),
  })

  if (error) {
    throw new Error(error.message || 'Failed to load reservation.')
  }

  if (Array.isArray(data)) {
    return (data[0] as ReservationRecord) || null
  }

  return (data as ReservationRecord) || null
}

export async function createReservation(payload: ReservationPayload): Promise<string> {
  if (!supabase) {
    throw new Error(
      'Reservation service is not configured yet. Please call +31 23 524 9255 or add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in Cloudflare Pages settings.',
    )
  }

  const { data, error } = await supabase.rpc('create_reservation', {
    p_customer_name: payload.customerName.trim(),
    p_phone: payload.phone.trim(),
    p_email: payload.email?.trim() || null,
    p_guests: Number(payload.guests),
    p_reservation_date: payload.reservationDate,
    p_reservation_time: payload.reservationTime,
    p_special_requests: payload.specialRequests?.trim() || null,
  })

  if (error) {
    throw new Error(error.message || 'Failed to submit reservation.')
  }

  return typeof data === 'string' ? data : String(data ?? '')
}

export async function updateReservation(
  id: string,
  payload: ReservationPayload,
): Promise<string> {
  if (!supabase) {
    throw new Error('Reservation service is not configured yet.')
  }

  const { data, error } = await supabase.rpc('update_reservation', {
    p_id: id,
    p_customer_name: payload.customerName.trim(),
    p_phone: payload.phone.trim(),
    p_email: payload.email?.trim() || null,
    p_guests: Number(payload.guests),
    p_reservation_date: payload.reservationDate,
    p_reservation_time: payload.reservationTime,
    p_special_requests: payload.specialRequests?.trim() || null,
  })

  if (error) {
    throw new Error(error.message || 'Failed to update reservation.')
  }

  return typeof data === 'string' && data ? data : id
}

export async function cancelReservation(id: string, phone: string): Promise<void> {
  if (!supabase) {
    throw new Error('Reservation service is not configured yet.')
  }

  const { error } = await supabase.rpc('cancel_reservation', {
    p_id: id,
    p_phone: phone.trim(),
  })

  if (error) {
    throw new Error(error.message || 'Failed to cancel reservation.')
  }
}

export async function subscribeNewsletter(payload: {
  email: string
  customerName?: string | null
  phone?: string | null
}): Promise<void> {
  if (!supabase) return

  const email = payload.email.trim().toLowerCase()
  if (!email) return

  const { error } = await supabase.rpc('subscribe_newsletter', {
    p_email: email,
    p_customer_name: payload.customerName?.trim() || null,
    p_phone: payload.phone?.trim() || null,
  })

  if (error) {
    throw new Error(error.message || 'Failed to subscribe to newsletter.')
  }
}

export interface RestaurantSettings {
  is_accepting_reservations: boolean
  closed_from: string | null
  closed_until: string | null
  closed_time_slots: Record<string, string[]> | null
  max_guests_per_booking: number | null
  max_guests_per_day: number | null
}

export async function getRestaurantSettings(): Promise<RestaurantSettings | null> {
  if (!supabase) return null

  const { data, error } = await supabase
    .from('restaurant_settings')
    .select(
      'is_accepting_reservations, closed_from, closed_until, closed_time_slots, max_guests_per_booking, max_guests_per_day',
    )
    .limit(1)
    .single()

  if (error || !data) return null
  return data as RestaurantSettings
}
