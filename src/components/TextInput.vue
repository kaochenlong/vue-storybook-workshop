<script setup lang="ts">
interface Props {
  /** 輸入框的值 */
  modelValue?: string
  /** placeholder 文字 */
  placeholder?: string
  /** 是否禁用 */
  disabled?: boolean
  /** 錯誤訊息 */
  error?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  placeholder: '',
  disabled: false,
  error: ''
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement
  emit('update:modelValue', target.value)
}
</script>

<template>
  <div class="text-input">
    <input
      type="text"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="{ 'has-error': error }"
      @input="handleInput"
    />
    <span v-if="error" class="error-message">{{ error }}</span>
  </div>
</template>

<style scoped>
.text-input input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.text-input input.has-error {
  border-color: #e53935;
}

.text-input input:disabled {
  background: #f5f5f5;
  cursor: not-allowed;
}

.error-message {
  display: block;
  color: #e53935;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
</style>
