import type { Meta, StoryObj } from '@storybook/vue3'
import Card from '../components/Card.vue'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

// TODO: 實作完整的 Story
export const Default: Story = {}
