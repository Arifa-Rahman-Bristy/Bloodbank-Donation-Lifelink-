<template>
  <div class="emergency-wrapper">
    <div class="emergency-card">
      <h2>🚨 Post Emergency Blood Request</h2>
      <p>Broadcast your urgency directly to nearby active donors</p>
      
      <form @submit.prevent="sendRequest">
        <div class="form-group">
          <label>Patient's Problem / Reason</label>
          <input type="text" placeholder="e.g. Thalassemia, Road Accident" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Blood Group Required</label>
            <select required>
              <option>A+</option><option>B+</option><option>O+</option><option>AB+</option>
            </select>
          </div>
          <div class="form-group">
            <label>Bags Needed (Qty)</label>
            <input type="number" min="1" placeholder="e.g. 2" required />
          </div>
        </div>
        <div class="form-group">
          <label>Hospital Name & Address</label>
          <input type="text" placeholder="e.g. Rajshahi Medical College Hospital" required />
        </div>
        <div class="form-group">
          <label>Contact Phone Number</label>
          <input type="tel" placeholder="01XXX-XXXXXX" required />
        </div>
        <button type="submit" class="btn-broadcast">Broadcast Request Instantly</button>
      </form>
    </div>
  </div>
</template>

<script setup>
const sendRequest = () => {
  alert('🚨 Emergency request successfully broadcasted to nearby live donors!')
}
</script>

<style scoped>
.emergency-wrapper { display: flex; justify-content: center; padding: 20px 0; }
.emergency-card { background: white; padding: 35px; border-radius: 16px; border: 1px solid #e2e8f0; width: 100%; max-width: 550px; text-align: left; box-shadow: 0 4px 20px rgba(225,29,72,0.02); }
.emergency-card h2 { color: #e11d48; font-size: 23px; font-weight: 800; }
.emergency-card p { color: #64748b; font-size: 14px; margin-top: 4px; margin-bottom: 24px; }
.form-group { margin-bottom: 18px; display: flex; flex-direction: column; gap: 6px; }
.form-group label { font-size: 13px; font-weight: 600; color: #475569; }
input, select { padding: 12px; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 14.5px; background: #f8fafc; outline: none; }
input:focus, select:focus { border-color: #e11d48; background: white; }
.form-row { display: flex; gap: 16px; }
.form-row .form-group { flex: 1; }
.btn-broadcast { width: 100%; padding: 14px; background: linear-gradient(135deg, #e11d48 0%, #be123c 100%); color: white; border: none; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 12px rgba(225, 29, 72, 0.2); }
</style>