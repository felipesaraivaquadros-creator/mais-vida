// src/services/profile.service.ts
import { supabase } from './supabase'

export type Profile = {
  id: string
  name: string
  email: string
  role: 'admin' | 'user'
}

export function getMyProfile(userId: string) {
  return supabase
    .from('profiles')
    .select('*')
    .eq('id', userId)
    .single()
}
