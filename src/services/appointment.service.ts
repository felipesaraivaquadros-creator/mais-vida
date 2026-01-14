import { supabase } from './supabase'

export function getMyAppointments() {
  return supabase
    .from('appointments')
    .select('*')
    .order('date', { ascending: true })
}

export function createAppointment(payload: any) {
  return supabase
    .from('appointments')
    .insert(payload)
}
