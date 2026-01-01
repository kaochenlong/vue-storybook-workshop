import type { Meta, StoryObj } from '@storybook/vue3'
import { within, userEvent, expect, fn } from 'storybook/test'
import LoginForm from '../components/LoginForm.vue'

const meta: Meta<typeof LoginForm> = {
  title: 'Components/LoginForm',
  component: LoginForm,
  tags: ['autodocs'],
  args: {
    onSubmit: fn()
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const SuccessfulSubmit: Story = {
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)

    await userEvent.type(canvas.getByLabelText('電子郵件'), 'test@example.com')
    await userEvent.type(canvas.getByLabelText('密碼'), 'password123')
    await userEvent.click(canvas.getByRole('button', { name: /登入/i }))

    await expect(args.onSubmit).toHaveBeenCalledWith({
      email: 'test@example.com',
      password: 'password123'
    })
  }
}

export const ValidationErrorEmpty: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)

    // 不輸入任何內容直接送出
    await userEvent.click(canvas.getByRole('button', { name: /登入/i }))

    // 驗證錯誤訊息顯示
    await expect(canvas.getByText('請輸入電子郵件')).toBeInTheDocument()
    await expect(canvas.getByText('請輸入密碼')).toBeInTheDocument()
  }
}
