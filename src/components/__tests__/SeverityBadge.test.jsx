import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import SeverityBadge from '../SeverityBadge'

function renderBadge(severity) {
  return render(
    <MemoryRouter>
      <SeverityBadge severity={severity} />
    </MemoryRouter>
  )
}

describe('SeverityBadge', () => {
  it('renders Safe by default', () => {
    renderBadge(undefined)
    expect(screen.getByRole('status')).toHaveTextContent('Safe')
  })

  it('renders Caution label', () => {
    renderBadge('caution')
    expect(screen.getByRole('status')).toHaveTextContent('Caution')
  })

  it('renders Dangerous label', () => {
    renderBadge('dangerous')
    expect(screen.getByRole('status')).toHaveTextContent('Dangerous')
  })

  it('has accessible aria-label', () => {
    renderBadge('caution')
    expect(screen.getByLabelText('Severity: Caution')).toBeInTheDocument()
  })
})
