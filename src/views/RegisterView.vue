<template>
  <div class="form-container">
    <div class="form-card">
      <div class="card-header">
        <h2>✨ Become a Lifesaver</h2>
        <p>Join our live directory and help people when they need it most.</p>
      </div>
      
      <form @submit.prevent="submitRegistration">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" v-model="form.name" placeholder="Enter your name" required />
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Blood Group</label>
            <select v-model="form.bloodGroup" required>
              <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
              <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
            </select>
          </div>
          <div class="form-group">
            <label>Phone Number</label>
            <input type="tel" v-model="form.phone" placeholder="01XXX-XXXXXX" required />
          </div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Area/City</label>
            <input type="text" v-model="form.area" placeholder="e.g. Kazla" required />
          </div>
          <div class="form-group">
            <label>District Address</label>
            <input type="text" v-model="form.address" placeholder="e.g. Rajshahi" required />
          </div>
        </div>
        <div class="form-group">
          <label>Last Donation Date (Optional)</label>
          <input type="date" v-model="form.lastDonationDate" />
          <small class="help-text">Leave empty if you've never donated blood before.</small>
        </div>
        
        <button type="submit" class="btn-submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Registering...' : 'Submit Registration' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isSubmitting = ref(false)

const form = ref({ 
  name: '', 
  bloodGroup: 'A+', 
  phone: '', 
  area: '', 
  address: '', 
  lastDonationDate: '' 
})

const submitRegistration = async () => {
  isSubmitting.value = true
  
  // Backend payload mapping according to database column names
  const payload = {
    full_name: form.value.name,
    blood_group: form.value.bloodGroup,
    phone: form.value.phone,
    location: `${form.value.area}, ${form.value.address}`,
    last_donation_date: form.value.lastDonationDate || null
  }

  try {
    const response = await fetch('http://127.0.0.1:8000/api/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload)
    })

    if (response.ok) {
      alert('Registration Successful! Taking you to the live availability directory.')
      router.push('/availability') // Donors page
    } else {
      const errorData = await response.json()
      alert('Registration failed: ' + (errorData.message || 'Check form details'))
    }
  } catch (error) {
    console.error('Error submitting form:', error)
    alert('Could not connect to backend server. Make sure "php artisan serve" is running.')
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.form-container { display: flex; justify-content: center; align-items: center; padding: 20px 0; }
.form-card { background: white; width: 100%; max-width: 580px; padding: 35px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 10px 30px rgba(0,0,0,0.02); }
.card-header { margin-bottom: 28px; text-align: left; }
.card-header h2 { font-size: 24px; font-weight: 800; color: #0f172a; }
.card-header p { color: #64748b; font-size: 14px; margin-top: 4px; }
.form-group { margin-bottom: 18px; display: flex; flex-direction: column; gap: 6px; text-align: left; }
.form-group label { font-size: 13px; font-weight: 600; color: #475569; }
input, select { padding: 12px; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 14.5px; background: #f8fafc; outline: none; width: 100%; }
input:focus, select:focus { border-color: #e11d48; background: white; }
.form-row { display: flex; gap: 16px; }
.form-row .form-group { flex: 1; }
.help-text { color: #94a3b8; font-size: 12px; margin-top: 2px; }
.btn-submit { width: 100%; padding: 14px; background: linear-gradient(135deg, #e11d48 0%, #be123c 100%); color: white; border: none; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; margin-top: 10px; }
.btn-submit:disabled { opacity: 0.6; cursor: not-allowed; }
</style>