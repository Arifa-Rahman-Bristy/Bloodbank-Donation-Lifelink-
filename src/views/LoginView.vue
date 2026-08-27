<template>
  <div class="login-container">
    <div class="login-card">
      <div class="card-header">
        <h2>🔑 Donor Login</h2>
        <p>Welcome back! Enter your details to log in.</p>
      </div>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label>Phone Number or Email</label>
          <input type="text" v-model="form.identity" placeholder="Enter phone or email" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" v-model="form.password" placeholder="••••••••" required />
        </div>

        <button type="submit" class="btn-login" :disabled="isLoading">
          {{ isLoading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isLoading = ref(false)

const form = ref({
  identity: '',
  password: ''
})

const handleLogin = async () => {
  isLoading.value = true
  try {
    const response = await fetch('http://127.0.0.1:8000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(form.value)
    })

    if (response.ok) {
      const data = await response.json()
      alert('Login Successful!')
      // টোকেন বা ইউজার ডাটা সেভ করার লজিক এখানে থাকবে
      localStorage.setItem('user', JSON.stringify(data.user))
      router.push('/availability')
    } else {
      alert('Invalid phone number or password!')
    }
  } catch (error) {
    console.error('Login error:', error)
    alert('Could not connect to backend.')
  } finally {
    isLoading.value = false
  }
}
</script>

<style scoped>
.login-container { display: flex; justify-content: center; align-items: center; padding: 40px 0; }
.login-card { background: white; width: 100%; max-width: 450px; padding: 35px; border-radius: 16px; border: 1px solid #e2e8f0; box-shadow: 0 4px 20px rgba(0,0,0,0.02); text-align: left; }
.card-header h2 { font-size: 24px; font-weight: 800; color: #0f172a; }
.card-header p { color: #64748b; font-size: 14px; margin-top: 4px; margin-bottom: 24px; }
.form-group { margin-bottom: 18px; display: flex; flex-direction: column; gap: 6px; }
.form-group label { font-size: 13px; font-weight: 600; color: #475569; }
input { padding: 12px; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 14.5px; background: #f8fafc; outline: none; }
input:focus { border-color: #e11d48; background: white; }
.btn-login { width: 100%; padding: 14px; background: linear-gradient(135deg, #e11d48 0%, #be123c 100%); color: white; border: none; border-radius: 8px; font-size: 15px; font-weight: 600; cursor: pointer; margin-top: 10px; }
.btn-login:disabled { opacity: 0.6; cursor: not-allowed; }
</style>