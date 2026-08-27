<template>
  <div class="page-container">
    <div class="heading-area">
      <h2><span class="text-red">🩸</span> Live Blood Stock Inventory</h2>
      <p>Real-time available blood units across organizations</p>
    </div>

    <div class="stock-grid">
      <div v-for="stock in stocks" :key="stock.stock_id" class="stock-card">
        <div class="blood-bg">{{ stock.blood_group }}</div>
        <div class="stock-details">
          <h4>{{ stock.organization_name }}</h4>
          <p>Available: <strong>{{ stock.available_units }} Bags</strong></p>
          <span class="expiry">Expiry Date: {{ stock.expiry_date }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const stocks = ref([
  { stock_id: 101, blood_group: 'A+', available_units: 14, expiry_date: '2026-08-15', organization_name: 'Rajshahi Central Blood Bank' },
  { stock_id: 102, blood_group: 'O+', available_units: 22, expiry_date: '2026-08-20', organization_name: 'Rajshahi Central Blood Bank' },
  { stock_id: 103, blood_group: 'B-', available_units: 3, expiry_date: '2026-08-05', organization_name: 'Red Crescent Society' },
  { stock_id: 104, blood_group: 'AB+', available_units: 8, expiry_date: '2026-08-25', organization_name: 'Popular Diagnostic Lab' }
])
</script>

<style scoped>
.page-container { text-align: left; }
.heading-area h2 { font-size: 24px; font-weight: 800; }
.text-red { color: #e11d48; }
.heading-area p { color: #64748b; font-size: 13.5px; margin-bottom: 20px; }

.stock-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 16px; }
.stock-card { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; display: flex; align-items: center; gap: 16px; }
.blood-bg { background: linear-gradient(135deg, #e11d48 0%, #be123c 100%); color: white; width: 50px; height: 50px; border-radius: 10px; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; }
.stock-details h4 { font-size: 14.5px; font-weight: 700; color: #0f172a; }
.stock-details p { font-size: 13px; color: #475569; margin-top: 2px; }
.expiry { font-size: 11px; color: #94a3b8; }
</style>