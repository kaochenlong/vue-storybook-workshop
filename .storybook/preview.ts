import type { Preview } from '@storybook/vue3-vite'
// TODO: 匯入 setup 函式
// import { setup } from '@storybook/vue3-vite'

// TODO: 匯入並建立 Pinia
// import { createPinia } from 'pinia'
// const pinia = createPinia()

// TODO: 匯入並建立 Router（使用 memory history）
// import { createMemoryHistory, createRouter } from 'vue-router'
// const router = createRouter({
//   history: createMemoryHistory(),
//   routes: [{ path: '/', component: { template: '<div />' } }]
// })

// TODO: 匯入並建立 I18n
// import { createI18n } from 'vue-i18n'
// const i18n = createI18n({ ... })

// TODO: 使用 setup 函式註冊插件
// setup((app) => {
//   app.use(pinia)
//   app.use(router)
//   app.use(i18n)
// })

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i
      }
    },
    a11y: {
      test: 'todo'
    }
  }
  // TODO: 加入 decorators 為所有 Story 加上 padding
}

export default preview
