'use server'

import { refresh } from 'next/cache'
import { createClient } from '@/lib/supabase/server'

export async function createTodo(
  _prevState: { error: string } | undefined,
  formData: FormData
) {
  const title = (formData.get('title') as string).trim()
  if (!title) return { error: 'Title is required' }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return { error: 'Unauthorized' }

  const { error } = await supabase
    .from('todos')
    .insert({ title, user_id: user.id })

  if (error) return { error: error.message }

  refresh()
}

export async function toggleTodo(id: string, isComplete: boolean) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return

  await supabase
    .from('todos')
    .update({ is_complete: !isComplete })
    .eq('id', id)
    .eq('user_id', user.id)

  refresh()
}

export async function deleteTodo(id: string) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return

  await supabase.from('todos').delete().eq('id', id).eq('user_id', user.id)

  refresh()
}
