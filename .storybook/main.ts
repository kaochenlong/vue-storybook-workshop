import type { StorybookConfig } from '@storybook/vue3-vite'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@chromatic-com/storybook',
    '@storybook/addon-vitest',
    '@storybook/addon-a11y',
    '@storybook/addon-docs'
    // TODO: 安裝並加入 '@storybook/addon-mcp'
  ],
  framework: {
    name: '@storybook/vue3-vite',
    options: {
      docgen: 'vue-component-meta'
    }
  }
  // TODO: 加入 features 設定
  // features: {
  //   experimentalComponentsManifest: true,
  //   experimentalCodeExamples: true
  // }
}

export default config
