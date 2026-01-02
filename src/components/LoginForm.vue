<script setup lang="ts">
// TODO: 匯入 ref
// import { ref } from 'vue'

// TODO: 定義 emit 事件
// - submit: [data: { email: string; password: string }]

// TODO: 建立響應式的 email、password、errors

// TODO: 實作 validate 函式（驗證必填欄位）

// TODO: 實作 handleSubmit 函式
</script>

<template>
  <form class="login-form">
    <!-- TODO: 加入 @submit.prevent="handleSubmit" -->
    <div class="form-group">
      <label for="email">電子郵件</label>
      <input id="email" type="email" />
      <!-- TODO: v-model 綁定、錯誤樣式、錯誤訊息 -->
    </div>

    <div class="form-group">
      <label for="password">密碼</label>
      <input id="password" type="password" />
      <!-- TODO: v-model 綁定、錯誤樣式、錯誤訊息 -->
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
