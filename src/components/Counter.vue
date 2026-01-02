<script setup lang="ts">
// TODO: 匯入 ref
// import { ref } from 'vue'

// TODO: 定義 Props 介面
// - initialValue?: number（計數器初始值）

// TODO: 使用 withDefaults 設定預設值

// TODO: 建立響應式的 count

// TODO: 實作 increment 和 decrement 函式
</script>

<template>
  <div class="counter">
    <!-- TODO: 實作計數器模板 -->
    <!-- 減少按鈕、顯示數值、增加按鈕 -->
    <button class="counter__btn">減少</button>
    <span class="counter__value">0</span>
    <button class="counter__btn">增加</button>
  </div>
</template>

<style scoped>
.counter {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.counter__btn {
  padding: 0.5rem 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  background: white;
  cursor: pointer;
}

.counter__btn:hover {
  background: #f0f0f0;
}

.counter__value {
  font-size: 1.5rem;
  font-weight: bold;
  min-width: 3rem;
  text-align: center;
}
</style>
