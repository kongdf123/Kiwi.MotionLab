<script setup lang="ts">
import { RouterView } from 'vue-router'
import { useKeyboard } from '@/hooks/useKeyboard'

useKeyboard()
</script>

<template>
  <RouterView />
</template>
