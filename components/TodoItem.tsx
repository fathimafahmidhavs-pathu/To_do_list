'use client'

import { useTransition } from 'react'
import { toggleTodo, deleteTodo } from '@/app/actions/todos'

type Todo = {
  id: string
  title: string
  is_complete: boolean
}

export default function TodoItem({ todo }: { todo: Todo }) {
  const [isPending, startTransition] = useTransition()

  function handleToggle() {
    startTransition(() => toggleTodo(todo.id, todo.is_complete))
  }

  function handleDelete() {
    startTransition(() => deleteTodo(todo.id))
  }

  return (
    <li
      className={`flex items-center gap-3 px-4 py-3 rounded-xl border bg-white transition-opacity ${isPending ? 'opacity-50' : 'opacity-100'}`}
    >
      <input
        type="checkbox"
        checked={todo.is_complete}
        onChange={handleToggle}
        disabled={isPending}
        className="w-4 h-4 rounded accent-[var(--color-primary)] cursor-pointer shrink-0"
      />
      <span
        className={`flex-1 text-sm ${todo.is_complete ? 'line-through text-[var(--color-muted)]' : 'text-[var(--color-navy)]'}`}
      >
        {todo.title}
      </span>
      <button
        onClick={handleDelete}
        disabled={isPending}
        aria-label="Delete task"
        className="text-[var(--color-muted)] hover:text-red-500 disabled:opacity-40 transition-colors text-lg leading-none"
      >
        &times;
      </button>
    </li>
  )
}
