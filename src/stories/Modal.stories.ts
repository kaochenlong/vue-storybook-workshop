import type { Meta, StoryObj } from '@storybook/vue3'
import Modal from '../components/Modal.vue'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

// TODO: 實作完整的 Story
export const Default: Story = {}
