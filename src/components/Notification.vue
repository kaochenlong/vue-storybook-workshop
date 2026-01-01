<script setup lang="ts">
interface Props {
  /** 通知類型 */
  type?: 'info' | 'success' | 'warning' | 'error'
  /** 通知標題 */
  title?: string
  /** 通知內容 */
  message: string
  /** 是否可關閉 */
  closable?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  type: 'info',
  title: '',
  closable: false
})

const emit = defineEmits<{
  close: []
}>()

const typeConfig = {
  info: { icon: 'ℹ️', color: '#1ea7fd' },
  success: { icon: '✓', color: '#4caf50' },
  warning: { icon: '⚠', color: '#ff9800' },
  error: { icon: '✕', color: '#e53935' }
}
</script>

<template>
  <div
    class="notification"
    :class="type"
    :style="{ borderLeftColor: typeConfig[type].color }"
  >
    <span class="icon">{{ typeConfig[type].icon }}</span>
    <div class="content">
      <strong v-if="title" class="title">{{ title }}</strong>
      <p class="message">{{ message }}</p>
    </div>
    <button
      v-if="closable"
      class="close-btn"
      aria-label="關閉"
      @click="emit('close')"
    >
      ×
    </button>
  </div>
</template>

<style scoped>
.notification {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border-left: 4px solid;
  border-radius: 4px;
  background: #f8f9fa;
}

.icon {
  font-size: 1.25rem;
  line-height: 1;
}

.content {
  flex: 1;
}

.title {
  display: block;
  margin-bottom: 0.25rem;
}

.message {
  margin: 0;
  color: #666;
}

.close-btn {
  background: none;
  border: none;
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  color: #999;
  padding: 0;
}

.close-btn:hover {
  color: #333;
}
</style>
