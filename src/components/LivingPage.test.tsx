import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { LivingPage } from './LivingPage'

vi.mock('../hooks/useBlocks', () => ({
  useBlocks: () => ({
    blocks: [],
    loading: false,
    addBlock: vi.fn(),
    editBlock: vi.fn(),
    deleteBlock: vi.fn(),
    reorderBlocks: vi.fn(),
  }),
}))

describe('LivingPage', () => {
  it('renders the living page title', () => {
    render(<LivingPage />)
    expect(screen.getByText('Living Page')).toBeInTheDocument()
  })

  it('shows empty state when no blocks exist', () => {
    render(<LivingPage />)
    expect(
      screen.getByText('No blocks yet. Start by adding one.'),
    ).toBeInTheDocument()
  })
})
