<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  /** 按鈕上顯示的文字 */
  label: string
  /** 是否為主要按鈕 */
  primary?: boolean
  /** 按鈕尺寸 */
  size?: 'small' | 'medium' | 'large'
  /** 背景顏色 */
  backgroundColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  primary: false,
  size: 'medium'
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const classes = computed(() => [
  'btn',
  `btn--${props.size}`,
  { 'btn--primary': props.primary }
])

const style = computed(() =>
  props.backgroundColor ? { backgroundColor: props.backgroundColor } : {}
)
</script>

<template>
  <button
    type="button"
    :class="classes"
    :style="style"
    @click="emit('click', $event)"
  >
    {{ label }}
  </button>
</template>

<style scoped>
.btn {
  font-family: 'Nunito Sans', 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-weight: 700;
  border: 0;
  border-radius: 3em;
  cursor: pointer;
  display: inline-block;
  line-height: 1;
  color: #333;
  background-color: #e0e0e0;
}

.btn--primary {
  color: white;
  background-color: #1ea7fd;
}

.btn--small {
  font-size: 12px;
  padding: 10px 16px;
}

.btn--medium {
  font-size: 14px;
  padding: 11px 20px;
}

.btn--large {
  font-size: 16px;
  padding: 12px 24px;
}
</style>
