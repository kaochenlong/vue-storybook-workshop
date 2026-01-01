import type { Meta, StoryObj } from '@storybook/vue3'
import TextInput from '../components/TextInput.vue'

const meta: Meta<typeof TextInput> = {
  title: 'Form/TextInput',
  component: TextInput
  // TODO: 加入 tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

// TODO: 實作各種 Story
export const Default: Story = {}
