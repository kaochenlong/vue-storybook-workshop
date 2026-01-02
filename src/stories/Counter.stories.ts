import type { Meta, StoryObj } from '@storybook/vue3'
import Counter from '../components/Counter.vue'

const meta: Meta<typeof Counter> = {
  title: 'Components/Counter',
  component: Counter,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

// TODO: 加入 play function 進行互動測試
// - 使用 userEvent.click 點擊按鈕
// - 使用 expect 驗證數值變化
