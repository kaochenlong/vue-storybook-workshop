<script setup lang="ts">
interface Props {
  /** 卡片標題 */
  title: string
  /** 卡片描述 */
  description?: string
  /** 圖片網址 */
  imageUrl?: string
  /** 是否顯示 footer */
  showFooter?: boolean
}

withDefaults(defineProps<Props>(), {
  description: '',
  imageUrl: '',
  showFooter: false
})
</script>

<template>
  <div class="card">
    <img
      v-if="imageUrl"
      :src="imageUrl"
      :alt="title"
      class="card-image"
    />
    <div class="card-body">
      <h3 class="card-title">{{ title }}</h3>
      <p v-if="description" class="card-description">{{ description }}</p>
      <slot />
    </div>
    <div v-if="showFooter" class="card-footer">
      <slot name="footer">
        <span class="default-footer">Card Footer</span>
      </slot>
    </div>
  </div>
</template>

<style scoped>
.card {
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  max-width: 320px;
}

.card-image {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.card-body {
  padding: 1rem;
}

.card-title {
  margin: 0 0 0.5rem;
  font-size: 1.25rem;
}

.card-description {
  margin: 0;
  color: #666;
  font-size: 0.875rem;
  line-height: 1.5;
}

.card-footer {
  padding: 0.75rem 1rem;
  border-top: 1px solid #e0e0e0;
  background: #f8f9fa;
}

.default-footer {
  color: #999;
  font-size: 0.75rem;
}
</style>
