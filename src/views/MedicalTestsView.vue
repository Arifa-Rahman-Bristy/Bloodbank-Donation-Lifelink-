<template>
  <div class="page-container">
    <div class="heading-area">
      <h2><span class="text-red">🧪</span> Blood Test History</h2>
      <p>Laboratory test reports and medical fitness records</p>
    </div>

    <div class="test-grid">
      <div v-for="test in tests" :key="test.test_id" class="test-card">
        <div class="test-header">
          <h4>{{ test.test_type }}</h4>
          <span class="status-pass">{{ test.result }}</span>
        </div>
        <p class="test-info">🏥 <strong>Lab/Hospital:</strong> {{ test.lab }}</p>
        <p class="test-info">📅 <strong>Test Date:</strong> {{ test.test_date }}</p>
        <p class="test-info">📝 <strong>Notes:</strong> {{ test.notes }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const tests = ref([
  { test_id: 1, test_type: 'Hepatitis B & C, HIV Screen', lab: 'Ibn Sina Diagnostic Lab', test_date: '2026-02-08', result: 'SAFE / PASSED', notes: 'Fit for blood donation' },
  { test_id: 2, test_type: 'Hemoglobin Count Test', lab: 'Rajshahi Central Lab', test_date: '2025-08-12', result: '14.2 g/dL (Normal)', notes: 'Sufficient Hb level' }
])
</script>

<style scoped>
.page-container { text-align: left; }
.heading-area h2 { font-size: 24px; font-weight: 800; }
.text-red { color: #e11d48; }
.heading-area p { color: #64748b; font-size: 13.5px; margin-bottom: 20px; }

.test-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 16px; }
.test-card { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; }
.test-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #f1f5f9; padding-bottom: 8px; }
.test-header h4 { font-size: 14.5px; font-weight: 700; color: #0f172a; }
.status-pass { color: #16a34a; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 3px 8px; border-radius: 12px; font-weight: 700; font-size: 11px; }
.test-info { font-size: 13px; color: #475569; margin-bottom: 4px; }
</style>