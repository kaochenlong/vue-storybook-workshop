import type { Meta, StoryObj } from '@storybook/vue3'
import Card from '../components/Card.vue'

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs']
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title: '卡片標題',
    description: '這是卡片的描述文字，可以放置更多內容說明。'
  }
}

export const WithImage: Story = {
  args: {
    title: '風景照片',
    description: '美麗的山景，拍攝於日出時分。',
    imageUrl: 'https://picsum.photos/320/180'
  }
}

export const WithFooter: Story = {
  args: {
    title: '產品卡片',
    description: '這是一個帶有 footer 的產品卡片。',
    showFooter: true
  }
}

export const FullFeatured: Story = {
  args: {
    title: '完整功能展示',
    description: '包含圖片、描述和 footer 的完整卡片。',
    imageUrl: 'https://picsum.photos/320/180?random=2',
    showFooter: true
  }
}

export const WithCustomFooter: Story = {
  args: {
    title: '自訂 Footer',
    description: '使用 slot 自訂 footer 內容。',
    showFooter: true
  },
  render: (args) => ({
    components: { Card },
    setup() {
      return { args }
    },
    template: `
      <Card v-bind="args">
        <template #footer>
          <button style="padding: 0.5rem 1rem; background: #1ea7fd; color: white; border: none; border-radius: 4px; cursor: pointer;">
            查看更多
          </button>
        </template>
      </Card>
    `
  })
}
