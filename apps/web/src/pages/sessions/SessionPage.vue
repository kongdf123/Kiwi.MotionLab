<template>
  <AppLayout>
    <div class="grid grid-cols-12 gap-6 h-full">
      <!-- Left Panel -->
      <div class="col-span-3 space-y-4">
        <AthleteSelector />

        <SessionControl />

        <SessionStateCard />
      </div>

      <!-- Center (Chart) -->
      <div class="col-span-6">
        <LiveForceChart />
      </div>

      <!-- Right Panel -->
      <div class="col-span-3 space-y-4">
        <SessionMetrics />
        <SessionHistory />
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue' 

import AthleteSelector from './components/AthleteSelector.vue'
import SessionControl from './components/SessionControl.vue'
import SessionStateCard from './components/SessionStateCard.vue'
import LiveForceChart from './components/LiveForceChart.vue'
import SessionMetrics from './components/SessionMetrics.vue'
import SessionHistory from './components/SessionHistory.vue'
</script>
