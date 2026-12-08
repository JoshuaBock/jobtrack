import type { Meta, StoryObj } from '@storybook/react-vite'

import App from './App'

const meta = {
  title: 'App/Shell',
  component: App,
  parameters: {
    layout: 'fullscreen',
    // Add the matching Figma frame once it exists:
    // design: { type: 'figma', url: '<Figma link to the frame>' },
  },
} satisfies Meta<typeof App>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
