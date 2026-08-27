<template>
  <div class="search-layout">
    <div class="search-box-card">
      <!-- আইকন এবং হেডিং রেড থিমে ম্যাচ করা -->
      <h2><span class="text-red">🔍</span> Smart Search Filter</h2>
      <p>Find nearby live donors instantly by setting filters</p>
      
      <div class="search-inputs">
        <div class="form-group">
          <label>Select Blood Group</label>
          <select v-model="searchBg">
            <option value="">All Groups</option>
            <option>A+</option><option>A-</option><option>B+</option><option>B-</option>
            <option>O+</option><option>O-</option><option>AB+</option><option>AB-</option>
          </select>
        </div>
        <div class="form-group">
          <label>Your Location / Area</label>
          <input type="text" v-model="searchLocation" placeholder="e.g. Rajshahi, Kazla" @keyup.enter="handleSearch" />
        </div>
        <!-- বাটনটিতে handleSearch ফাংশন যুক্ত করা হয়েছে -->
        <button class="btn-search" @click="handleSearch">Find Lifesavers</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const searchBg = ref('')
const searchLocation = ref('')

const handleSearch = () => {
  // Query param হিসেবে ডাটা পাঠানো হচ্ছে
  const query = {}
  if (searchBg.value) query.bloodGroup = searchBg.value
  if (searchLocation.value.trim()) query.location = searchLocation.value.trim()

  router.push({
    path: '/availability',
    query: query
  })
}
</script>

<style scoped>
.search-layout { display: flex; justify-content: center; padding: 40px 0; }
.search-box-card { background: white; padding: 35px; border-radius: 16px; border: 1px solid #e2e8f0; width: 100%; max-width: 500px; text-align: left; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.01); }
.search-box-card h2 { font-size: 24px; font-weight: 800; color: #0f172a; }
.text-red { color: #e11d48; }
.search-box-card p { color: #64748b; font-size: 14px; margin-top: 4px; margin-bottom: 24px; }

.form-group { margin-bottom: 18px; display: flex; flex-direction: column; gap: 6px; }
.form-group label { font-size: 13px; font-weight: 600; color: #475569; }

input, select { padding: 12px; border: 1.5px solid #e2e8f0; border-radius: 8px; font-size: 14.5px; background: #f8fafc; outline: none; transition: all 0.2s; }

input:focus, select:focus { border-color: #e11d48; background: white; box-shadow: 0 0 0 3px rgba(225, 29, 72, 0.08); }

.btn-search { 
  width: 100%; 
  padding: 14px; 
  background: linear-gradient(135deg, #e11d48 0%, #be123c 100%); 
  color: white; 
  border: none; 
  border-radius: 8px; 
  font-size: 15px; 
  font-weight: 600; 
  cursor: pointer; 
  margin-top: 10px; 
  transition: opacity 0.2s;
  box-shadow: 0 4px 12px rgba(225, 29, 72, 0.2);
}

.btn-search:hover {
  opacity: 0.95;
}
</style>