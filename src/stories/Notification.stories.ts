import type { Meta, StoryObj } from '@storybook/vue3'
import Notification from '../components/Notification.vue'

const meta: Meta<typeof Notification> = {
  title: 'Components/Notification',
  component: Notification,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    message: '這是一則通知訊息'
  }
}

// TODO: 加入不同類型的 Story
// - Info、Success、Warning、Error
// - WithTitle（帶標題）
// - Closable（可關閉）
