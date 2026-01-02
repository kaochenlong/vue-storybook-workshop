<script setup lang="ts">
// TODO: 定義 Props 介面
// - type?: 'info' | 'success' | 'warning' | 'error'（通知類型）
// - title?: string（通知標題）
// - message: string（通知內容）
// - closable?: boolean（是否可關閉）

// TODO: 使用 withDefaults 設定預設值

// TODO: 定義 emit 事件（close）

// TODO: 定義 typeConfig 物件（icon 和 color）
</script>

<template>
  <div class="notification">
    <!-- TODO: 加入動態 class 和 style -->
    <span class="icon">ℹ️</span>
    <div class="content">
      <!-- TODO: 條件顯示 title -->
      <p class="message">通知訊息</p>
    </div>
    <!-- TODO: 條件顯示關閉按鈕 -->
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
