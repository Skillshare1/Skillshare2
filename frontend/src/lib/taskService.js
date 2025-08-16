// frontend/src/lib/taskService.js
import { supabase } from './supabase';

/**
 * Create a task row after chain tx succeeds.
 * Expects shape:
 * {
 *  title, description, reward, location, category, deadline, contact,
 *  latitude, longitude, image_url, poster_wallet, poster_email,
 *  status, tx_hash, created_at
 * }
 */
export async function addTask(task) {
  // whitelist columns to avoid RLS issues with unexpected props
  const row = {
    title: task.title,
    description: task.description,
    reward: Number(task.reward ?? 0),
    location: task.location ?? '',
    category: task.category ?? '',
    deadline: task.deadline ?? null,
    contact: task.contact ?? '',
    latitude: task.latitude ? Number(task.latitude) : null,
    longitude: task.longitude ? Number(task.longitude) : null,
    image_url: task.image_url ?? null,
    poster_wallet: task.poster_wallet ?? task.wallet ?? '',
    poster_email: task.poster_email ?? task.email ?? '',
    status: task.status ?? 'open',
    tx_hash: task.tx_hash ?? '',
    created_at: task.created_at ?? new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from('tasks')
    .insert(row)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function getTasks() {
  const { data, error } = await supabase
    .from('tasks')
    .select(
      `
      id, title, description, reward, location, category, deadline, contact,
      latitude, longitude, image_url, poster_wallet, poster_email,
      status, tx_hash, created_at
      `
    )
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data || [];
}
