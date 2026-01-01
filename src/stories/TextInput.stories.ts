import type { Meta, StoryObj } from '@storybook/vue3'
import { within, userEvent, expect } from 'storybook/test'
import TextInput from '../components/TextInput.vue'

const meta: Meta<typeof TextInput> = {
  title: 'Form/TextInput',
  component: TextInput,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    placeholder: '請輸入文字'
  }
}

export const WithValue: Story = {
  args: {
    modelValue: '已輸入的內容'
  }
}

export const WithError: Story = {
  args: {
    modelValue: 'invalid',
    error: '格式不正確'
  }
}

export const Disabled: Story = {
  args: {
    modelValue: '無法編輯',
    disabled: true
  }
}

export const InteractionTest: Story = {
  args: {
    placeholder: '請輸入'
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const input = canvas.getByPlaceholderText('請輸入')

    await userEvent.type(input, 'Hello World')

    await expect(input).toHaveValue('Hello World')
  }
}
