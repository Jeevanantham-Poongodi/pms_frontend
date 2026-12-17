// @vitest-environment jsdom
import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

vi.mock('../src/supabaseClient', () => ({ auth: null, authConfigError: 'not configured' }))
vi.mock('../src/api', () => ({
  api: { health: () => Promise.resolve({ status: 'ok', database: 'ok' }) },
  describeError: () => 'error',
}))

const { default: App } = await import('../src/App')

describe('App', () => {
  it('renders the title and the API status', async () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: 'Pharmacy Management System' })).toBeTruthy()
    expect(await screen.findByText('API ok · database ok')).toBeTruthy()
  })
})
