<template>
  <div class="page-container">
    <div class="heading-area">
      <h2><span class="text-red">📜</span> Donation History Records</h2>
      <p>Log of all voluntary and emergency donations</p>
    </div>

    <div class="table-card">
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Blood Group</th>
            <th>Quantity</th>
            <th>Hospital</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="donation in history" :key="donation.donation_id">
            <td>{{ donation.donation_date }}</td>
            <td><span class="badge">{{ donation.blood_group }}</span></td>
            <td>{{ donation.quantity }} Bag(s)</td>
            <td>{{ donation.hospital }}</td>
            <td>{{ donation.notes }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const history = ref([
  { donation_id: 1, donation_date: '2026-02-10', blood_group: 'O+', quantity: 1, hospital: 'Rajshahi Medical College', notes: 'Routine donor contribution' },
  { donation_id: 2, donation_date: '2025-08-15', blood_group: 'O+', quantity: 1, hospital: 'Popular Diagnostic Center', notes: 'Emergency ICU support' }
])
</script>

<style scoped>
.page-container { text-align: left; }
.heading-area h2 { font-size: 24px; font-weight: 800; }
.text-red { color: #e11d48; }
.heading-area p { color: #64748b; font-size: 13.5px; margin-bottom: 20px; }

.table-card { background: white; border: 1px solid #e2e8f0; border-radius: 12px; overflow-x: auto; }
table { width: 100%; border-collapse: collapse; font-size: 13.5px; text-align: left; }
th { background: #f8fafc; padding: 12px 16px; border-bottom: 1px solid #e2e8f0; color: #475569; font-weight: 700; }
td { padding: 12px 16px; border-bottom: 1px solid #f1f5f9; }
.badge { background: #fff1f2; color: #e11d48; font-weight: 800; padding: 2px 6px; border-radius: 4px; font-size: 12px; }
</style>