<template>
  <AppLayout>
    <div class="grid grid-cols-4 gap-6">
      <Card title="Active Sessions" value="14" />

      <Card title="Athletes" value="132" />

      <Card title="Devices" value="24" />

      <Card title="Alerts" value="3" />
    </div>
  </AppLayout>
</template>

<script setup>
import AppLayout from '../layouts/AppLayout.vue'

import Card from '../components/Card.vue'
</script>
