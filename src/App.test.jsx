import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App.jsx'
import { projects } from './data.js'

describe('Portfolio', () => {
  it('shows the name and every project', () => {
    render(<App />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Angus Winter')
    for (const p of projects) {
      expect(screen.getByText(p.name)).toBeInTheDocument()
    }
  })

  it('opens one project at a time', async () => {
    const user = userEvent.setup()
    render(<App />)
    const [first, second] = screen.getAllByRole('button')

    await user.click(first)
    expect(first).toHaveAttribute('aria-expanded', 'true')

    await user.click(second)
    expect(first).toHaveAttribute('aria-expanded', 'false')
    expect(second).toHaveAttribute('aria-expanded', 'true')
  })

  it('links to email', () => {
    render(<App />)
    const mail = screen.getAllByRole('link').find((a) => a.getAttribute('href')?.startsWith('mailto:'))
    expect(mail).toBeDefined()
  })
})
