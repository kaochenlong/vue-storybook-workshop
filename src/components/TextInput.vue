<script setup lang="ts">
// TODO: 定義 props
// - modelValue: string
// - placeholder: string
// - disabled: boolean
// - error: string

// TODO: 定義 emits
// - update:modelValue

// TODO: 實作 handleInput 函式
</script>

<template>
  <!-- TODO: 實作 template -->
  <div class="text-input">
    <input type="text" />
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

.error-message {
  display: block;
  color: #e53935;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}
</style>
