import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import { within, userEvent, expect, fn } from 'storybook/test'
import Modal from '../components/Modal.vue'

const meta: Meta<typeof Modal> = {
  title: 'Components/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg']
    }
  },
  args: {
    onClose: fn(),
    onConfirm: fn()
  },
  // 因為使用 Teleport，需要在 body 渲染
  parameters: {
    layout: 'fullscreen'
  }
}

export default meta
type Story = StoryObj<typeof meta>

// 基本範例 - 使用 render function 控制開關
export const Default: Story = {
  args: {
    title: '確認刪除',
    size: 'md'
  },
  render: (args) => ({
    components: { Modal },
    setup() {
      const isOpen = ref(true)
      return { args, isOpen }
    },
    template: `
      <div style="padding: 2rem;">
        <button @click="isOpen = true">開啟 Modal</button>
        <Modal
          v-bind="args"
          :isOpen="isOpen"
          @close="isOpen = false; args.onClose?.()"
          @confirm="isOpen = false; args.onConfirm?.()"
        >
          <p>確定要刪除這個項目嗎？此操作無法復原。</p>
        </Modal>
      </div>
    `
  })
}

export const Small: Story = {
  args: {
    title: '小型 Modal',
    size: 'sm'
  },
  render: (args) => ({
    components: { Modal },
    setup() {
      const isOpen = ref(true)
      return { args, isOpen }
    },
    template: `
      <div style="padding: 2rem;">
        <button @click="isOpen = true">開啟 Modal</button>
        <Modal
          v-bind="args"
          :isOpen="isOpen"
          @close="isOpen = false"
          @confirm="isOpen = false"
        >
          <p>這是一個小型的 Modal。</p>
        </Modal>
      </div>
    `
  })
}

export const Large: Story = {
  args: {
    title: '大型 Modal',
    size: 'lg'
  },
  render: (args) => ({
    components: { Modal },
    setup() {
      const isOpen = ref(true)
      return { args, isOpen }
    },
    template: `
      <div style="padding: 2rem;">
        <button @click="isOpen = true">開啟 Modal</button>
        <Modal
          v-bind="args"
          :isOpen="isOpen"
          @close="isOpen = false"
          @confirm="isOpen = false"
        >
          <p>這是一個大型的 Modal，適合顯示更多內容。</p>
          <p>可以放入表單、列表或其他複雜的內容。</p>
        </Modal>
      </div>
    `
  })
}

// 互動測試
export const InteractionTest: Story = {
  args: {
    title: '互動測試',
    size: 'md'
  },
  render: (args) => ({
    components: { Modal },
    setup() {
      const isOpen = ref(false)
      return { args, isOpen }
    },
    template: `
      <div style="padding: 2rem;">
        <button data-testid="open-btn" @click="isOpen = true">開啟 Modal</button>
        <Modal
          v-bind="args"
          :isOpen="isOpen"
          @close="isOpen = false; args.onClose?.()"
          @confirm="isOpen = false; args.onConfirm?.()"
        >
          <p>測試 Modal 互動功能</p>
        </Modal>
      </div>
    `
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement)

    // 點擊按鈕開啟 Modal
    await userEvent.click(canvas.getByTestId('open-btn'))

    // 等待 Modal 出現（在 body 中）
    const body = within(document.body)
    await expect(body.getByRole('dialog')).toBeInTheDocument()
    await expect(body.getByText('互動測試')).toBeInTheDocument()

    // 點擊確認按鈕
    await userEvent.click(body.getByRole('button', { name: /確認/i }))

    // 驗證 onConfirm 被呼叫
    await expect(args.onConfirm).toHaveBeenCalled()
  }
}
