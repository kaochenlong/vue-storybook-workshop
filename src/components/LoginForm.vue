<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  submit: [data: { email: string; password: string }]
}>()

const email = ref('')
const password = ref('')
const errors = ref<{ email?: string; password?: string }>({})

function validate() {
  errors.value = {}

  if (!email.value) {
    errors.value.email = '請輸入電子郵件'
  }

  if (!password.value) {
    errors.value.password = '請輸入密碼'
  }

  return Object.keys(errors.value).length === 0
}

function handleSubmit() {
  if (validate()) {
    emit('submit', {
      email: email.value,
      password: password.value
    })
  }
}
</script>

<template>
  <form class="login-form" @submit.prevent="handleSubmit">
    <div class="form-group">
      <label for="email">電子郵件</label>
      <input
        id="email"
        v-model="email"
        type="email"
        :class="{ 'has-error': errors.email }"
      />
      <span v-if="errors.email" class="error">{{ errors.email }}</span>
    </div>

    <div class="form-group">
      <label for="password">密碼</label>
      <input
        id="password"
        v-model="password"
        type="password"
        :class="{ 'has-error': errors.password }"
      />
      <span v-if="errors.password" class="error">{{ errors.password }}</span>
    </div>

    <button type="submit" class="submit-btn">登入</button>
  </form>
</template>

<style scoped>
.login-form {
  max-width: 300px;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.form-group input.has-error {
  border-color: #e53935;
}

.error {
  display: block;
  color: #e53935;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.submit-btn {
  width: 100%;
  padding: 0.75rem;
  background: #1ea7fd;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  cursor: pointer;
}

.submit-btn:hover {
  background: #0d8de0;
}
</style>
