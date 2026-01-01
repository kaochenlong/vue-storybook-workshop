import type { Meta, StoryObj } from '@storybook/vue3'
import Button from '../components/Button.vue'

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large']
    },
    backgroundColor: { control: 'color' }
  }
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: '按鈕'
  }
}

export const Primary: Story = {
  args: {
    label: '主要按鈕',
    primary: true
  }
}

export const Large: Story = {
  args: {
    label: '大按鈕',
    size: 'large'
  }
}

export const Small: Story = {
  args: {
    label: '小按鈕',
    size: 'small'
  }
}
