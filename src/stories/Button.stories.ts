import type { Meta, StoryObj } from '@storybook/vue3'
import Button from '../components/Button.vue'

// TODO: 設定 meta（title, component, tags, argTypes）

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button
}

export default meta
type Story = StoryObj<typeof meta>

// TODO: 建立不同的 Story variants
// - Default
// - Primary
// - Large
// - Small

export const Default: Story = {}
