import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import App from './App'

describe('App', () => {
  it('renders the sandbox heading', () => {
    render(<App />)

    const heading = screen.getByRole('heading', {
      level: 1,
      name: 'JobTrack React Sandbox',
    })

    expect(heading).toBeDefined()
  })
})
