<template>
  <div class="directory-container">
    <div class="heading-area">
      <h2><span class="text-red">👥</span> Live Registered Donors</h2>
      <p>Automated with Medical Guidelines (90-Days Anti-Lock System)</p>
    </div>

    <div class="donors-grid">
      <div v-for="donor in donors" :key="donor.id" class="donor-card" :class="{ 'locked-card': !donor.isAvailable }">
        <div class="card-header">
          <div class="avatar" :class="{ 'locked-avatar': !donor.isAvailable }">
            {{ donor.name.split(' ').map(n => n[0]).join('') }}
          </div>
          <div class="meta">
            <h3>{{ donor.name }}</h3>
            <span>📍 {{ donor.area }}, {{ donor.address }}</span>
          </div>
          <div class="blood-badge" :class="{ 'locked-badge': !donor.isAvailable }">{{ donor.bloodGroup }}</div>
        </div>

        <div class="card-body">
          <div class="info-row">
            <span class="lbl">Last Donation:</span>
            <span class="val">{{ donor.lastDonationDate || 'Never' }}</span>
          </div>
          <div class="info-row">
            <span class="lbl">Medical Status:</span>
            <span v-if="donor.isAvailable" class="pill pill-ok">Ready to Donate</span>
            <span v-else class="pill pill-lock">Locked (Within 90 Days)</span>
          </div>
        </div>

        <a :href="donor.isAvailable ? 'tel:' + donor.phone : '#'" 
           class="btn-action" 
           :class="{ 'btn-lock': !donor.isAvailable }"
           @click="!donor.isAvailable && $event.preventDefault()">
           {{ donor.isAvailable ? '📞 Contact Donor' : '🔒 Auto-Locked' }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const checkAvailability = (lastDateString) => {
  if (!lastDateString) return true
  const lastDonation = new Date(lastDateString)
  const today = new Date()
  const diffDays = Math.ceil(Math.abs(today - lastDonation) / (1000 * 60 * 60 * 24))
  return diffDays > 90
}

const donors = ref([
  { id: 1, name: 'Tanvir Rahman', bloodGroup: 'A+', lastDonationDate: '2026-06-15', area: 'Kazla', address: 'Rajshahi', phone: '01712XXXXXX', isAvailable: checkAvailability('2026-06-15') },
  { id: 2, name: 'Anika Tasnim', bloodGroup: 'O+', lastDonationDate: '2026-02-10', area: 'Talaimari', address: 'Rajshahi', phone: '01934XXXXXX', isAvailable: checkAvailability('2026-02-10') },
  { id: 3, name: 'Asif Iqbal', bloodGroup: 'B+', lastDonationDate: '', area: 'Mirpur', address: 'Dhaka', phone: '01521XXXXXX', isAvailable: checkAvailability('') },
  { id: 5, name: 'Sadiya Afrin', bloodGroup: 'A+', lastDonationDate: '2025-11-12', area: 'Dhap', address: 'Rangpur', phone: '01822XXXXXX', isAvailable: checkAvailability('2025-11-12') }
])
</script>

<style scoped>
.directory-container { text-align: left; }
.heading-area { margin-bottom: 30px; }
.heading-area h2 { font-size: 26px; font-weight: 800; color: #0f172a; }
.text-red { color: #e11d48; }
.heading-area p { color: #64748b; font-size: 14.5px; margin-top: 4px; }
.donors-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(290px, 1fr)); gap: 24px; }


.donor-card { 
  background: white; 
  border: 1px solid #fecdd3; 
  border-radius: 16px; 
  padding: 22px; 
  display: flex; 
  flex-direction: column; 
  justify-content: space-between; 
  position: relative; 
  box-shadow: 0 4px 15px rgba(225, 29, 72, 0.02);
  transition: transform 0.2s, box-shadow 0.2s;
}
.donor-card:hover:not(.locked-card) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(225, 29, 72, 0.05);
}


.locked-card { opacity: 0.6; background: #f8fafc; border-color: #e2e8f0; box-shadow: none; }

.card-header { display: flex; align-items: center; gap: 12px; margin-bottom: 16px; }
.avatar { width: 44px; height: 44px; background: #fff1f2; color: #e11d48; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 14px; border: 1px solid #ffe4e6; }
.locked-avatar { background: #e2e8f0; color: #64748b; border-color: #cbd5e1; }

.meta h3 { font-size: 15.5px; font-weight: 700; color: #0f172a; }
.meta span { color: #64748b; font-size: 12.5px; }

.blood-badge { position: absolute; right: 22px; top: 22px; background: #e11d48; color: white; padding: 4px 10px; border-radius: 6px; font-weight: 800; font-size: 12.5px; }
.locked-badge { background: #64748b; }

.card-body { border-top: 1px dashed #e2e8f0; border-bottom: 1px dashed #e2e8f0; padding: 12px 0; margin-bottom: 16px; display: flex; flex-direction: column; gap: 6px; }
.info-row { display: flex; justify-content: space-between; font-size: 13px; }
.lbl { color: #64748b; }
.val { color: #0f172a; font-weight: 600; }

.pill { padding: 2px 8px; border-radius: 12px; font-size: 11px; font-weight: 600; }
.pill-ok { color: #16a34a; background: #f0fdf4; }
.pill-lock { color: #ef4444; background: #fef2f2; }


.btn-action { 
  display: block; 
  text-align: center; 
  background: linear-gradient(135deg, #e11d48 0%, #be123c 100%); 
  color: white; 
  text-decoration: none; 
  padding: 12px; 
  border-radius: 8px; 
  font-weight: 600; 
  font-size: 13.5px; 
  box-shadow: 0 4px 12px rgba(225, 29, 72, 0.15);
  transition: opacity 0.2s;
}
.btn-action:hover:not(.btn-lock) {
  opacity: 0.95;
}
.btn-lock { background: #cbd5e1; color: #94a3b8; cursor: not-allowed; box-shadow: none; }
</style>