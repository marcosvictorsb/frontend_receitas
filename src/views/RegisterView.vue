<template>
  <Toast />
  <div class="register-page">
    <Card class="register-card">
      <template #content>
        <div class="header">

          <div class="logo">
            <i class="pi pi-user"></i>
          </div>

          <h1>Registrar</h1>
          <p>Crie sua conta para acessar suas receitas</p>
        </div>


        <div class="form-area">
          <FloatLabel>
            <InputText id="name" v-model="name" fluid />
            <label for="name">Nome</label>
          </FloatLabel>

          <FloatLabel>
            <InputText type="email" id="email" v-model="email" fluid />
            <label for="email">Email</label>
            <Message v-if="invalidEmail" 
            severity="error" 
            size="small" 
            variant="simple">Email inválido</Message>
          </FloatLabel>
          

          <FloatLabel>
            <Password id="password" type="password" v-model="password" fluid >
              <template #header>
                <div>
                  Escolha uma senha forte
                </div>
              </template>

              <template #footer>
                <Divider />
                
                <div class="password-requirements">
                  <div :class="hasMinLength ? 'valid' : 'invalid'">
                    <i class="pi pi-check-circle"> Minino de 8 caracteres</i>                  
                  </div>
                  
                  <div :class="hasUpperCase ? 'valid' : 'invalid'">
                    <i class="pi pi-check-circle"> Contém letra maiúscula</i>
                  </div>

                  <div :class="hasLowerCase ? 'valid' : 'invalid'">
                    <i class="pi pi-check-circle"> Contém letra minúscula</i>
                    </div>

                  <div :class="hasNumber ? 'valid' : 'invalid'">
                    <i class="pi pi-check-circle"> Contém número</i>
                  </div>

                  <div :class="hasSpecialChar ? 'valid' : 'invalid'">
                    <i class="pi pi-check-circle"> Contém caractere especial</i>
                  </div>

                </div>
                

              </template>
            </Password>
            <label for="password">Senha</label>
          </FloatLabel>

          <FloatLabel>
            <Password
              id="confirm"
              v-model="confirmPassword"
              :feedback="false"
              toggleMask
              fluid
            />
            <label for="confirm">
              Confirmar senha
            </label>

            <small v-if="confirmPassword && confirmPassword !== password" :class="passwordsMatch ? 'success' : 'error'">
              As senhas não coincidem
            </small>
          </FloatLabel>

          <Button label="Registrar" class="w-full" :disabled="!isFormValid"  @click="handleRegister" />

          <Divider />

          <div class="footer">

          Já possui uma conta?

          <a
            href="#"
            @click.prevent="goToLogin"
          >
            Entrar
          </a>

        </div>
        </div>


        </template>

    </Card>

  </div>
</template>

<script setup>

import { ref, computed } from 'vue'

import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'

import Card from 'primevue/card'
import Message from 'primevue/message'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Divider from 'primevue/divider'
import FloatLabel from 'primevue/floatlabel'
import authService from '@/services/auth.service'

const router = useRouter()
const toast = useToast()


const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const invalidEmail = computed(() => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return email.value && !emailRegex.test(email.value)
})


const hasMinLength = computed(() => password.value.length >= 8)
const hasUpperCase = computed(() => /[A-Z]/.test(password.value))
const hasLowerCase = computed(() => /[a-z]/.test(password.value))
const hasNumber = computed(() => /[0-9]/.test(password.value))
const hasSpecialChar = computed(() => /[!@#$%^&*(),.?":{}|<>]/.test(password.value))

const passwordsMatch = computed(() => {
  return (
    password.value &&
    confirmPassword.value &&
    password.value === confirmPassword.value
  )
})

const isFormValid = computed(() => {
  return hasMinLength.value && hasUpperCase.value && hasLowerCase.value && hasNumber.value && hasSpecialChar.value && passwordsMatch.value
})


const handleRegister = async () => {
  try {
    await authService.signUp({
      name: name.value,
      login: email.value,
      password: password.value,
    })


    router.push({ path: '/', query: { registered: 'true' } });
  } catch (error) {
    if(error.status === 400) {
      const message = error?.message || 'Email já registrado'
      toast.add({ severity: 'warn', summary: 'Aviso', detail: message, life: 3000 });
      return
    }

    toast.add({ severity: 'error', summary: 'Erro', detail: 'Ocorreu um erro ao registrar', life: 3000 });
  }
}


const goToLogin = () => {
  router.push('/')
}

</script>

<style scoped>
.register-page {
  min-height: 100vh;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 2rem;
  
  background: 
    linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)),
    url('https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1974');
  background-size: cover;
  background-position: center;
}

.register-card {
  width: 100%;
  max-width: 500px;
  border-radius: 1rem;
}

.header {
  text-align: center;
  margin-bottom: 2rem;
}

.logo {
  width: 70px;
  height: 70px;

  border-radius: 20px;
  
  background: var(--p-primary-color);
  color: #fff;
  
  display: flex;
  align-items: center;
  justify-content: center;
  
  margin: 0 auto 1rem;
  
  font-size: 1.5rem;
}

.header h1 {
  margin-bottom: .5rem;
}

.header p {
  color: var(--p-text-muted-color);
}

.form-area {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.footer {
  text-align: center;
  color: var(--p-text-muted-color);
}


.password-requirements {
  display: flex;
  flex-direction: column;
  gap: .5rem;
}

.valid {
  color: #16a34a;

  display: flex;
  align-items: center;
  gap: .5rem;
}

.invalid {
  color: #9ca3af;

  display: flex;
  align-items: center;
  gap: .5rem;
}

.success {
  color: #16a34a;
}

.error {
  color: #dc2626;
}

</style>