import TodoItem from './TodoItem'

type Todo = {
  id: string
  title: string
  is_complete: boolean
}

export default function TodoList({ todos }: { todos: Todo[] }) {
  if (todos.length === 0) {
    return (
      <p className="text-center text-[var(--color-muted)] text-sm py-10">
        No tasks yet. Add one above.
      </p>
    )
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  )
}
