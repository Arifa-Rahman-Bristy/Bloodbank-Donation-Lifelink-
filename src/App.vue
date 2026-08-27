<template>
  <div class="mobile-app-shell">
    
    <!-- Sidebar / Navigation Drawer Overlay -->
    <div 
      class="drawer-overlay" 
      :class="{ 'is-open': isDrawerOpen }" 
      @click="closeDrawer"
    ></div>

    <!-- Sidebar / Navigation Drawer -->
    <aside class="app-drawer" :class="{ 'is-open': isDrawerOpen }">
      <div class="drawer-header">
        <div class="user-profile-preview">
          <span class="avatar">🩸</span>
          <div class="user-info">
            <h4>LifeLink App</h4>
            <p>Gift Blood, Save Life</p>
          </div>
        </div>
        <button class="close-btn" @click="closeDrawer">✕</button>
      </div>

      <div class="drawer-menu">
        <router-link to="/" class="drawer-item" @click="closeDrawer">
          <span class="icon">🏠</span> Home
        </router-link>
        <router-link to="/search" class="drawer-item" @click="closeDrawer">
          <span class="icon">🔍</span> Search Donors
        </router-link>
        <router-link to="/availability" class="drawer-item" @click="closeDrawer">
          <span class="icon">👥</span> Donor List
        </router-link>
        <router-link to="/emergency" class="drawer-item" @click="closeDrawer">
          <span class="icon">🚨</span> SOS Request
        </router-link>
        <router-link to="/organizations" class="drawer-item" @click="closeDrawer">
          <span class="icon">🏥</span> Hospitals & Labs
        </router-link>
        <router-link to="/stock" class="drawer-item" @click="closeDrawer">
          <span class="icon">📦</span> Blood Stock
        </router-link>

        <hr class="menu-divider" />

        <router-link to="/donations" class="drawer-item" @click="closeDrawer">
          <span class="icon">📜</span> Donation History
        </router-link>
        <router-link to="/medical-tests" class="drawer-item" @click="closeDrawer">
          <span class="icon">📋</span> Medical Test Reports
        </router-link>

        <!-- 🔑 Login Option Added Here -->
        <router-link to="/login" class="drawer-item highlight login-link" @click="closeDrawer">
          <span class="icon">🔑</span> Login
        </router-link>

        <!-- ➕ Register as Donor -->
        <router-link to="/register" class="drawer-item highlight" @click="closeDrawer">
          <span class="icon">➕</span> Register as Donor
        </router-link>
      </div>

      <div class="drawer-footer">
        <p>LifeLink Mobile v1.0</p>
      </div>
    </aside>

    <!-- Top Mobile App Header -->
    <header class="app-header">
      <div class="header-left">
        <!-- Sidebar Menu Toggle Button -->
        <button class="menu-btn" @click="toggleDrawer" aria-label="Open Menu">
          ☰
        </button>
        <div class="brand">
          <span class="logo-icon">🩸</span>
          <h1 class="brand-name">LifeLink</h1>
        </div>
      </div>
      
      <router-link to="/emergency" class="sos-btn">
        <span>🚨</span> SOS Request
      </router-link>
    </header>

    <!-- Main Scrollable Content Area -->
    <main class="app-content">
      <router-view />
    </main>

    <!-- Bottom Mobile Navigation Bar -->
    <nav class="bottom-nav">
      <router-link to="/" class="nav-item">
        <span class="icon">🏠</span>
        <span class="label">Home</span>
      </router-link>
      <router-link to="/search" class="nav-item">
        <span class="icon">🔍</span>
        <span class="label">Search</span>
      </router-link>
      <router-link to="/availability" class="nav-item">
        <span class="icon">👥</span>
        <span class="label">Donors</span>
      </router-link>
      <router-link to="/organizations" class="nav-item">
        <span class="icon">🏥</span>
        <span class="label">Hospitals</span>
      </router-link>
      <router-link to="/stock" class="nav-item">
        <span class="icon">📦</span>
        <span class="label">Stock</span>
      </router-link>
    </nav>

  </div>
</template>

<script setup>
import { ref } from 'vue'

const isDrawerOpen = ref(false)

const toggleDrawer = () => {
  isDrawerOpen.value = !isDrawerOpen.value
}

const closeDrawer = () => {
  isDrawerOpen.value = false
}
</script>

<style>
/* Global Mobile Reset */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  -webkit-tap-highlight-color: transparent;
}

body {
  background-color: #f8fafc;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

/* App Mobile Shell Container */
.mobile-app-shell {
  width: 100%;
  max-width: 430px;
  height: 100vh;
  max-height: 932px;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  position: relative;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

@media (min-width: 480px) {
  .mobile-app-shell {
    border-radius: 28px;
    height: 90vh;
    border: 8px solid #0f172a;
  }
}

/* Header UI */
.app-header {
  height: 60px;
  background: #ffffff;
  padding: 0 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #f1f5f9;
  z-index: 10;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.menu-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #0f172a;
  padding: 2px 6px;
  border-radius: 6px;
}

.menu-btn:active {
  background: #f1f5f9;
}

.brand {
  display: flex;
  align-items: center;
  gap: 6px;
}

.logo-icon {
  font-size: 20px;
}

.brand-name {
  font-size: 20px;
  font-weight: 800;
  color: #e11d48;
  letter-spacing: -0.5px;
}

.sos-btn {
  background: #ffe4e6;
  color: #e11d48;
  font-size: 12px;
  font-weight: 700;
  padding: 8px 12px;
  border-radius: 20px;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 4px;
}

/* Content Area */
.app-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  padding-bottom: 80px;
}

/* Bottom Navigation Bar */
.bottom-nav {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 65px;
  background: #ffffff;
  border-top: 1px solid #f1f5f9;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 10;
}

.nav-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-decoration: none;
  color: #94a3b8;
  gap: 3px;
  width: 20%;
}

.nav-item .icon {
  font-size: 20px;
  transition: transform 0.2s ease;
}

.nav-item .label {
  font-size: 11px;
  font-weight: 600;
}

.nav-item.router-link-exact-active {
  color: #e11d48;
}

.nav-item.router-link-exact-active .icon {
  transform: translateY(-2px) scale(1.1);
}

/* -------------------------------------- */
/* SIDEBAR DRAWER STYLES                  */
/* -------------------------------------- */
.drawer-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(15, 23, 42, 0.5);
  backdrop-filter: blur(2px);
  z-index: 90;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.drawer-overlay.is-open {
  opacity: 1;
  pointer-events: auto;
}

.app-drawer {
  position: absolute;
  top: 0;
  left: 0;
  width: 280px;
  height: 100%;
  background: #ffffff;
  z-index: 100;
  transform: translateX(-100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  box-shadow: 4px 0 20px rgba(0,0,0,0.1);
}

.app-drawer.is-open {
  transform: translateX(0);
}

.drawer-header {
  background: linear-gradient(135deg, #e11d48 0%, #be123c 100%);
  color: white;
  padding: 24px 16px 16px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.user-profile-preview {
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar {
  font-size: 28px;
  background: rgba(255,255,255,0.2);
  padding: 6px;
  border-radius: 50%;
}

.user-info h4 {
  font-size: 16px;
  font-weight: 700;
}

.user-info p {
  font-size: 12px;
  opacity: 0.85;
}

.close-btn {
  background: none;
  border: none;
  color: white;
  font-size: 18px;
  cursor: pointer;
  padding: 4px;
}

.drawer-menu {
  flex: 1;
  padding: 16px 12px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.drawer-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  color: #334155;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  border-radius: 10px;
  transition: background 0.2s;
}

.drawer-item .icon {
  font-size: 18px;
}

.drawer-item:active, .drawer-item.router-link-active {
  background: #fff1f2;
  color: #e11d48;
}

.drawer-item.highlight {
  background: #f8fafc;
  border: 1px dashed #cbd5e1;
  color: #0f172a;
  margin-top: 6px;
}

.drawer-item.login-link {
  background: #fff1f2;
  border: 1px solid #fecdd3;
  color: #e11d48;
}

.menu-divider {
  border: 0;
  height: 1px;
  background: #f1f5f9;
  margin: 10px 0;
}

.drawer-footer {
  padding: 14px 16px;
  border-top: 1px solid #f1f5f9;
  text-align: center;
  font-size: 11px;
  color: #94a3b8;
}
</style>