import type { Meta, StoryObj } from '@storybook/vue3'
import LoginForm from '../components/LoginForm.vue'

const meta: Meta<typeof LoginForm> = {
  title: 'Components/LoginForm',
  component: LoginForm,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

// TODO: 加入 play function 進行互動測試
// - SuccessfulSubmit：填入正確資料並送出
// - ValidationError：不填資料直接送出，驗證錯誤訊息
