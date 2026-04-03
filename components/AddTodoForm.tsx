'use client'

import { useActionState, useRef, useEffect } from 'react'
import { createTodo } from '@/app/actions/todos'

export default function AddTodoForm() {
  const [state, action, pending] = useActionState(createTodo, undefined)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (!pending && !state?.error) {
      formRef.current?.reset()
    }
  }, [pending, state])

  return (
    <form ref={formRef} action={action} className="flex gap-2 mb-6">
      <input
        name="title"
        type="text"
        required
        placeholder="Add a new task..."
        className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]"
      />
      <button
        type="submit"
        disabled={pending}
        className="bg-[var(--color-secondary)] hover:opacity-90 disabled:opacity-60 text-white font-medium px-4 py-2 rounded-lg text-sm transition-opacity shrink-0"
      >
        {pending ? 'Adding...' : 'Add'}
      </button>
      {state?.error && (
        <p className="w-full text-red-500 text-xs mt-1">{state.error}</p>
      )}
    </form>
  )
}
