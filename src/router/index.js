import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import RegisterView from '@/views/RegisterView.vue'
import SearchView from '@/views/SearchView.vue'
import EmergencyView from '@/views/EmergencyView.vue'
import AvailabilityView from '@/views/AvailabilityView.vue'
import OrganizationsView from '@/views/OrganizationsView.vue'
import StockView from '@/views/StockView.vue'
import DonationsView from '@/views/DonationsView.vue'
import MedicalTestsView from '@/views/MedicalTestsView.vue'
import LoginView from '@/views/LoginView.vue' 

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/register', name: 'register', component: RegisterView },
    { path: '/login', name: 'login', component: LoginView }, 
    { path: '/search', name: 'search', component: SearchView },
    { path: '/emergency', name: 'emergency', component: EmergencyView },
    { path: '/availability', name: 'availability', component: AvailabilityView },
    { path: '/organizations', name: 'organizations', component: OrganizationsView },
    { path: '/stock', name: 'stock', component: StockView },
    { path: '/donations', name: 'donations', component: DonationsView },
    { path: '/medical-tests', name: 'medical-tests', component: MedicalTestsView }
  ]
})

export default router