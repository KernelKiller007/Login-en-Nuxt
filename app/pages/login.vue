<template>
  <v-card class="login-card" elevation="8" max-width="450">
    <v-card-title class="text-center pa-6">
      <v-icon color="primary" size="64" class="mb-4">mdi-account-circle</v-icon>
      <h2 class="text-h4 font-weight-bold primary--text">Iniciar Sesión</h2>
    </v-card-title>

    <v-card-text class="pa-6">
      <v-form ref="form" v-model="valid" lazy-validation @submit.prevent="handleLogin">
        <v-text-field
          v-model="username"
          :rules="usernameRules"
          label="Usuario"
          prepend-inner-icon="mdi-account"
          variant="outlined"
          required
          class="mb-4"
        ></v-text-field>

        <v-text-field
          v-model="password"
          :rules="passwordRules"
          label="Contraseña"
          prepend-inner-icon="mdi-lock"
          variant="outlined"
          :type="showPassword ? 'text' : 'password'"
          :append-inner-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
          @click:append-inner="showPassword = !showPassword"
          required
          class="mb-2"
        ></v-text-field>

        <v-checkbox
          v-model="rememberMe"
          label="Recordar mis datos"
          color="primary"
          hide-details
          class="mb-4"
        ></v-checkbox>

        <v-btn
          type="submit"
          color="primary"
          size="large"
          block
          :disabled="!valid"
          :loading="loading"
        >
          <v-icon left>mdi-login</v-icon>
          Iniciar Sesión
        </v-btn>
      </v-form>

      <v-divider class="my-6"></v-divider>

      <div class="text-center">
        <v-btn variant="text" color="secondary" size="small">
          <v-icon left>mdi-account-question</v-icon>
          ¿Olvidaste tu contraseña?
        </v-btn>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Estados reactivos
const username = ref('')
const password = ref('')
const showPassword = ref(false)
const rememberMe = ref(false)
const valid = ref(true)
const loading = ref(false)
const form = ref()

// Reglas de validación
const usernameRules = [
  (v: string) => !!v || 'El usuario es requerido',
  (v: string) => (v && v.length >= 3) || 'El usuario debe tener al menos 3 caracteres'
]

const passwordRules = [
  (v: string) => !!v || 'La contraseña es requerida',
  (v: string) => (v && v.length >= 6) || 'La contraseña debe tener al menos 6 caracteres'
]

// Función para manejar el login
const handleLogin = async () => {
  const { valid } = await form.value.validate()
  
  if (valid) {
    loading.value = true
    
    // Simular proceso de login
    setTimeout(() => {
      loading.value = false
      alert(`Login exitoso!\nUsuario: ${username.value}\nRecordar: ${rememberMe.value}`)
      
      // Aquí puedes redirigir a otra página o manejar la autenticación
      // navigateTo('/dashboard')
    }, 1500)
  }
}
</script>

<style scoped>
.login-card {
  border-radius: 16px;
  margin: 20px auto;
}

:deep(.v-card-title) {
  background: linear-gradient(135deg, #1976d2 0%, #42a5f5 100%);
  color: white;
}

:deep(.v-card-title h2) {
  color: white !important;
}
</style>