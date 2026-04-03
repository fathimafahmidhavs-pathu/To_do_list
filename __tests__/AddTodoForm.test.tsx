import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import AddTodoForm from '@/components/AddTodoForm'

vi.mock('@/app/actions/todos', () => ({
  createTodo: vi.fn(async () => undefined),
}))

describe('AddTodoForm', () => {
  it('renders an input and a submit button', () => {
    render(<AddTodoForm />)
    expect(screen.getByPlaceholderText('Add a new task...')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument()
  })

  it('submit button is enabled when input has text', async () => {
    render(<AddTodoForm />)
    const input = screen.getByPlaceholderText('Add a new task...')
    const button = screen.getByRole('button', { name: /add/i })

    await userEvent.type(input, 'Buy groceries')
    expect(button).not.toBeDisabled()
  })

  it('submit button is enabled even with empty input (HTML required handles it)', () => {
    render(<AddTodoForm />)
    const button = screen.getByRole('button', { name: /add/i })
    // Button starts enabled; the `required` attribute on the input prevents submission
    expect(button).not.toBeDisabled()
  })
})
