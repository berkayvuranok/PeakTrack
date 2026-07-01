import { supabase } from '@/lib/supabase/client'

export const STORAGE_BUCKETS = {
  avatars: 'avatars',
  progressPhotos: 'progress-photos',
  exerciseImages: 'exercise-images',
} as const

export function getPublicUrl(bucket: keyof typeof STORAGE_BUCKETS, path: string) {
  const { data } = supabase.storage.from(STORAGE_BUCKETS[bucket]).getPublicUrl(path)
  return data.publicUrl
}

export async function getSignedUrl(
  bucket: keyof typeof STORAGE_BUCKETS,
  path: string,
  expiresInSeconds = 3600,
) {
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKETS[bucket])
    .createSignedUrl(path, expiresInSeconds)
  if (error) throw error
  return data.signedUrl
}

export async function uploadFile(
  bucket: keyof typeof STORAGE_BUCKETS,
  path: string,
  file: File,
) {
  const { data, error } = await supabase.storage
    .from(STORAGE_BUCKETS[bucket])
    .upload(path, file, { upsert: true, cacheControl: '3600' })
  if (error) throw error
  return data
}
