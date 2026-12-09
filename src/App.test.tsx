import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { AppRouter } from './app/router/AppRouter'

describe('Aplikasi inventaris', () => {
  it('menampilkan kerangka aplikasi berbahasa Indonesia', () => {
    render(
      <MemoryRouter>
        <AppRouter />
      </MemoryRouter>,
    )

    expect(screen.getByRole('heading', { name: 'Manajemen Inventaris' })).toBeInTheDocument()
    expect(screen.getByText('Inventaris Bersama')).toBeInTheDocument()
  })
})
