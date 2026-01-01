import type { Meta, StoryObj } from '@storybook/vue3'
import { within, userEvent, expect } from 'storybook/test'
import Counter from '../components/Counter.vue'

const meta: Meta<typeof Counter> = {
  title: 'Components/Counter',
  component: Counter,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithInitialValue: Story = {
  args: {
    initialValue: 10
  }
}

export const InteractionTest: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const incrementButton = canvas.getByRole('button', { name: /增加/i })

    // 點擊三次增加按鈕
    await userEvent.click(incrementButton)
    await userEvent.click(incrementButton)
    await userEvent.click(incrementButton)

    // 驗證數值為 3
    await expect(canvas.getByText('3')).toBeInTheDocument()
  }
}
