import type { Meta, StoryObj } from '@storybook/vue3'
import { fn } from 'storybook/test'
import Notification from '../components/Notification.vue'

const meta: Meta<typeof Notification> = {
  title: 'Components/Notification',
  component: Notification,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error']
    }
  },
  args: {
    onClose: fn()
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Info: Story = {
  args: {
    type: 'info',
    message: '這是一則資訊通知'
  }
}

export const Success: Story = {
  args: {
    type: 'success',
    title: '操作成功',
    message: '您的資料已成功儲存'
  }
}

export const Warning: Story = {
  args: {
    type: 'warning',
    title: '注意',
    message: '您的帳號將於 7 天後到期'
  }
}

export const Error: Story = {
  args: {
    type: 'error',
    title: '錯誤',
    message: '無法連線至伺服器，請稍後再試'
  }
}

export const Closable: Story = {
  args: {
    type: 'info',
    title: '提示',
    message: '點擊右上角可關閉此通知',
    closable: true
  }
}
