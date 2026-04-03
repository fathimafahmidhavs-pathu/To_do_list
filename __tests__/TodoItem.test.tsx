import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect } from 'vitest'
import TodoItem from '@/components/TodoItem'

const toggleMock = vi.fn(async () => undefined)
const deleteMock = vi.fn(async () => undefined)

vi.mock('@/app/actions/todos', () => ({
  toggleTodo: (...args: unknown[]) => toggleMock(...args),
  deleteTodo: (...args: unknown[]) => deleteMock(...args),
}))

const incompleteTodo = { id: '1', title: 'Buy milk', is_complete: false }
const completeTodo = { id: '2', title: 'Walk dog', is_complete: true }

describe('TodoItem', () => {
  it('renders the task title', () => {
    render(<TodoItem todo={incompleteTodo} />)
    expect(screen.getByText('Buy milk')).toBeInTheDocument()
  })

  it('does not apply strikethrough for incomplete task', () => {
    render(<TodoItem todo={incompleteTodo} />)
    const title = screen.getByText('Buy milk')
    expect(title.className).not.toContain('line-through')
  })

  it('applies strikethrough when is_complete is true', () => {
    render(<TodoItem todo={completeTodo} />)
    const title = screen.getByText('Walk dog')
    expect(title.className).toContain('line-through')
  })

  it('calls toggleTodo when checkbox is clicked', async () => {
    render(<TodoItem todo={incompleteTodo} />)
    await userEvent.click(screen.getByRole('checkbox'))
    expect(toggleMock).toHaveBeenCalledWith('1', false)
  })

  it('calls deleteTodo when delete button is clicked', async () => {
    render(<TodoItem todo={incompleteTodo} />)
    await userEvent.click(screen.getByRole('button', { name: /delete task/i }))
    expect(deleteMock).toHaveBeenCalledWith('1')
  })
})
