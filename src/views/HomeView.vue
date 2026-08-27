<template>
  <div class="home-container">
    <!-- Hero Banner Card -->
    <div class="hero-card">
      <span class="badge">🩸 Every Drop Counts</span>
      <h2>Donate Blood, Save Life</h2>
      <p>আপনার ১ ব্যাগ রক্ত বাঁচাতে পারে একটি মুমূর্ষু জীবন।</p>
      
      <div class="action-buttons">
        <router-link to="/emergency" class="btn btn-primary">জরুরি রক্ত চাই</router-link>
        <router-link to="/register" class="btn btn-secondary">ডোনার হোন</router-link>
      </div>
    </div>

    <!-- Quick Blood Group Search -->
    <div class="section-title">
      <h3>দ্রুত রক্ত খুঁজুন</h3>
    </div>
    
    <div class="blood-grid">
      <div v-for="group in bloodGroups" :key="group" class="blood-chip" @click="searchGroup(group)">
        <span class="drop-icon">🩸</span>
        <span class="group-name">{{ group }}</span>
      </div>
    </div>

    <!-- Quick Feature Grid -->
    <div class="section-title">
      <h3>অ্যাপ সার্ভিসেস</h3>
    </div>

    <div class="feature-cards">
      <router-link to="/availability" class="feature-card">
        <span class="f-icon">👥</span>
        <div>
          <h4>খালি ডোনার তালিকা</h4>
          <p>রক্তদানে প্রস্তুত ডোনারগণ</p>
        </div>
      </router-link>

      <router-link to="/organizations" class="feature-card">
        <span class="f-icon">🏥</span>
        <div>
          <h4>হাসপাতাল ও ব্ল্যাংক</h4>
          <p>নিকটস্থ ব্লাড ব্যাংক তথ্য</p>
        </div>
      </router-link>

      <router-link to="/medical-tests" class="feature-card">
        <span class="f-icon">📋</span>
        <div>
          <h4>মেডিকেল টেস্ট রিপোর্ট</h4>
          <p>ডোনার স্বাস্থ্য পরীক্ষা তথ্য</p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']

const searchGroup = (group) => {
  router.push({ path: '/search', query: { group } })
}
</script>

<style scoped>
.home-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

/* Hero Banner */
.hero-card {
  background: linear-gradient(135deg, #e11d48 0%, #9f1239 100%);
  border-radius: 20px;
  padding: 22px 18px;
  color: white;
  box-shadow: 0 10px 20px rgba(225, 29, 72, 0.2);
}

.badge {
  background: rgba(255, 255, 255, 0.2);
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 11px;
  font-weight: 600;
}

.hero-card h2 {
  font-size: 22px;
  margin-top: 10px;
  font-weight: 800;
  line-height: 1.3;
}

.hero-card p {
  font-size: 13px;
  opacity: 0.9;
  margin-top: 6px;
  margin-bottom: 18px;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.btn {
  flex: 1;
  text-align: center;
  padding: 12px;
  border-radius: 12px;
  font-size: 13px;
  font-weight: 700;
  text-decoration: none;
}

.btn-primary {
  background: #ffffff;
  color: #e11d48;
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.15);
  color: #ffffff;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Section Title */
.section-title h3 {
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
}

/* Blood Group Grid */
.blood-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
}

.blood-chip {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 12px 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.blood-chip:active {
  transform: scale(0.95);
  background: #fff1f2;
  border-color: #fda4af;
}

.group-name {
  font-weight: 800;
  font-size: 14px;
  color: #0f172a;
}

/* Feature Cards */
.feature-cards {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.feature-card {
  background: #ffffff;
  border: 1px solid #f1f5f9;
  border-radius: 16px;
  padding: 14px;
  display: flex;
  align-items: center;
  gap: 14px;
  text-decoration: none;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);
}

.f-icon {
  font-size: 24px;
  background: #f8fafc;
  padding: 10px;
  border-radius: 12px;
}

.feature-card h4 {
  font-size: 14px;
  color: #0f172a;
  font-weight: 700;
}

.feature-card p {
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
}
</style>