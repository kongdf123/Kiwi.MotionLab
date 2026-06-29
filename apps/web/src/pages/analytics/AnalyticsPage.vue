<template>
  <AppLayout>
    <div class="space-y-6">
      <FilterToolbar />

      <KpiOverview />

      <TrendChart />

      <div class="grid grid-cols-12 gap-6">
        <div class="col-span-7">
          <AthleteComparison />
        </div>

        <div class="col-span-5">
          <SessionTable />
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup lang="ts">
import AppLayout from '@/layouts/AppLayout.vue'

import FilterToolbar from './components/FilterToolbar.vue'

import KpiOverview from './components/KpiOverview.vue'

import TrendChart from './components/TrendChart.vue'

import AthleteComparison from './components/AthleteComparison.vue'

import SessionTable from './components/SessionTable.vue'
</script>
