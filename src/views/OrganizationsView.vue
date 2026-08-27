<template>
  <div class="page">
    <div class="page-header">
      <h2>🏥 হাসপাতাল ও ব্লাড ব্যাংক</h2>
      <p>জরুরি যোগাযোগের জন্য সরাসরি কল করুন</p>
    </div>

    <div class="org-cards">
      <div v-for="org in organizations" :key="org.id" class="org-card">
        <div class="card-top">
          <h3>{{ org.organization_name }}</h3>
          <span class="badge">{{ org.type }}</span>
        </div>

        <div class="card-body">
          <p>📍 {{ org.address }}</p>
          <p>📧 {{ org.email }}</p>
        </div>

        <a :href="'tel:' + org.phone" class="call-btn">
          📞 কল করুন: {{ org.phone }}
        </a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const organizations = ref([
  { id: 1, organization_name: 'Rajshahi Central Blood Bank', type: 'Blood Bank', address: 'Medical Road, Rajshahi', phone: '01700000000', email: 'info@rcbb.org' },
  { id: 2, organization_name: 'Red Crescent Society', type: 'NGO', address: 'Kazla, Rajshahi', phone: '01800000000', email: 'contact@redcrescent.org' },
  { id: 3, organization_name: 'Popular Diagnostic Center', type: 'Hospital', address: 'Kazihata, Rajshahi', phone: '01900000000', email: 'support@popular.com' }
])
</script>

<style scoped>
.page-header {
  margin-bottom: 16px;
}

.page-header h2 {
  font-size: 18px;
  font-weight: 800;
  color: #0f172a;
}

.page-header p {
  font-size: 12px;
  color: #64748b;
  margin-top: 2px;
}

.org-cards {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.org-card {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 16px;
  padding: 16px;
}

.card-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 10px;
}

.card-top h3 {
  font-size: 15px;
  font-weight: 700;
  color: #0f172a;
}

.badge {
  background: #fff1f2;
  color: #e11d48;
  font-size: 10px;
  font-weight: 700;
  padding: 4px 8px;
  border-radius: 8px;
}

.card-body p {
  font-size: 12px;
  color: #475569;
  margin-bottom: 4px;
}

.call-btn {
  display: block;
  text-align: center;
  background: #e11d48;
  color: white;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  padding: 10px;
  border-radius: 10px;
  margin-top: 12px;
}
</style>