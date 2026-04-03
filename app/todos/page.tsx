import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { logout } from '@/app/actions/auth'
import AddTodoForm from '@/components/AddTodoForm'
import TodoList from '@/components/TodoList'

export default async function TodosPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: todos } = await supabase
    .from('todos')
    .select('id, title, is_complete')
    .eq('user_id', user.id)
    .order('created_at', { ascending: true })

  return (
    <div className="min-h-screen bg-[var(--color-background)]">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-lg mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-[var(--color-navy)]">
            My Tasks
          </h1>
          <form action={logout}>
            <button
              type="submit"
              className="text-sm text-[var(--color-muted)] hover:text-[var(--color-navy)] transition-colors"
            >
              Log out
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-lg mx-auto px-4 py-8">
        <AddTodoForm />
        <TodoList todos={todos ?? []} />
      </main>
    </div>
  )
}
