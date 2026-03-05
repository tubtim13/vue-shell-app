<script setup lang="ts">
import { ref, onMounted, useTemplateRef } from 'vue';
import {
  loadAndInit,
  type SinghaAuthElement,
} from './core/services/auth-module-loader.service';

const authEl = useTemplateRef<SinghaAuthElement>('authEl');
const user = ref<Record<string, string> | null>(null);
const isReady = ref(false);
const error = ref<string | null>(null);

onMounted(async () => {
  try {
    await loadAndInit(authEl.value!);
  } catch (err) {
    error.value = String(err);
  }
});

function onAuthReady(event: Event) {
  const { user: u } = (event as CustomEvent<{ user: Record<string, string> | null }>).detail;
  isReady.value = true;
  user.value = u;
}

function onAuthLogin(event: Event) {
  const { user: u } = (event as CustomEvent<{ user: Record<string, string> }>).detail;
  user.value = u;
}

function onAuthLogout() {
  user.value = null;
}

function onAuthError(event: Event) {
  const { error: e } = (event as CustomEvent<{ error: unknown }>).detail;
  error.value = String(e);
}

function login() {
  authEl.value?.login();
}

function logout() {
  authEl.value?.logout();
}
</script>

<template>
  <!-- Headless Lit auth element — no visual output, handles MSAL lifecycle -->
  <singha-auth
    ref="authEl"
    @singha-auth-ready="onAuthReady"
    @singha-auth-login="onAuthLogin"
    @singha-auth-logout="onAuthLogout"
    @singha-auth-error="onAuthError"
  />

  <div class="shell-container">
    <header class="shell-header">
      <span class="shell-title">Vue Shell App</span>

      <div class="auth-controls">
        <template v-if="user">
          <span class="user-name">{{ user['name'] }}</span>
          <button class="btn btn-logout" @click="logout">Logout</button>
        </template>
        <template v-else>
          <button class="btn btn-login" :disabled="!isReady" @click="login">
            {{ isReady ? 'Login with Microsoft' : 'Initialising...' }}
          </button>
        </template>
      </div>
    </header>

    <main class="shell-main">
      <div v-if="error" class="error-banner" role="alert">
        <strong>Auth error:</strong> {{ error }}
      </div>

      <div v-if="!isReady && !error" class="status-card">
        <p class="loading">Loading authentication module...</p>
      </div>

      <div v-else-if="user" class="welcome-card">
        <h2>Welcome, {{ user['name'] }}!</h2>
        <dl class="user-details">
          <dt>Email</dt>
          <dd>{{ user['username'] }}</dd>
          <dt>Tenant</dt>
          <dd>{{ user['tenantId'] }}</dd>
          <dt>Name</dt>
          <dd>{{ user['name'] }}</dd>
        </dl>
      </div>

      <div v-else-if="isReady" class="status-card">
        <h2>You are not signed in</h2>
        <p>Click <strong>Login with Microsoft</strong> to authenticate.</p>
      </div>
    </main>
  </div>
</template>

<style scoped>
/* ── Shell layout ───────────────────────────────────────────── */
.shell-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  font-family: system-ui, sans-serif;
}

/* ── Header ─────────────────────────────────────────────────── */
.shell-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 1.5rem;
  height: 3.5rem;
  background: #0f172a;
  color: #f8fafc;
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.3);
}

.shell-title {
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.02em;
}

/* ── Auth controls ──────────────────────────────────────────── */
.auth-controls {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.user-name {
  font-size: 0.875rem;
  color: #94a3b8;
}

.btn {
  padding: 0.4rem 1rem;
  border: none;
  border-radius: 0.375rem;
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.15s;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-login {
  background: #2563eb;
  color: #fff;
}

.btn-login:not(:disabled):hover {
  background: #1d4ed8;
}

.btn-logout {
  background: #475569;
  color: #f8fafc;
}

.btn-logout:hover {
  background: #334155;
}

/* ── Main content ───────────────────────────────────────────── */
.shell-main {
  flex: 1;
  padding: 2rem 1.5rem;
  background: #f1f5f9;
}

/* ── Cards ──────────────────────────────────────────────────── */
.welcome-card,
.status-card {
  max-width: 480px;
  margin: 0 auto;
  padding: 2rem;
  background: #fff;
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.08);
}

.welcome-card h2,
.status-card h2 {
  margin: 0 0 1rem;
  font-size: 1.25rem;
  color: #0f172a;
}

.user-details {
  display: grid;
  grid-template-columns: 6rem 1fr;
  gap: 0.25rem 0.75rem;
  margin: 0;
  font-size: 0.875rem;
}

.user-details dt {
  font-weight: 600;
  color: #64748b;
}

.user-details dd {
  margin: 0;
  color: #0f172a;
  word-break: break-all;
}

.loading {
  color: #64748b;
  font-size: 0.9rem;
}

/* ── Error banner ───────────────────────────────────────────── */
.error-banner {
  max-width: 480px;
  margin: 0 auto 1.5rem;
  padding: 0.75rem 1rem;
  background: #fef2f2;
  border: 1px solid #fca5a5;
  border-radius: 0.5rem;
  color: #991b1b;
  font-size: 0.875rem;
}
</style>
