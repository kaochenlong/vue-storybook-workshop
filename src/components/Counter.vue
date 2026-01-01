<script setup lang="ts">
import { ref } from 'vue'

/** 計數器的初始值 */
interface Props {
  initialValue?: number
}

const props = withDefaults(defineProps<Props>(), {
  initialValue: 0
})

const count = ref(props.initialValue)

function increment() {
  count.value++
}

function decrement() {
  count.value--
}
</script>

<template>
  <div class="counter">
    <button class="counter__btn" @click="decrement">減少</button>
    <span class="counter__value">{{ count }}</span>
    <button class="counter__btn" @click="increment">增加</button>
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
