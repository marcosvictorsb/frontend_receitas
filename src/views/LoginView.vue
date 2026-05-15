<template>
  <Toast />
  <div class="login-page">
    <Card class="login-card">
      <template #content>
        <div class="logo-area">
          <div class="logo-box">
            <i class="pi pi-star-fill"></i>
          </div>
          <h1>Receitas</h1>
          <p>Faça login para acessar suas receitas</p>
        </div>  
        
        <div class="form-area">
          <FloatLabel>
            <InputText type="email" id="email" v-model="email" fluid 
              :class="{ 'p-invalid': emailTouched && !isValidEmail(email) }"
              @blur="emailTouched = true"
            />
            <label for="email">Email</label>
          </FloatLabel>

          <FloatLabel>
            <Password id="password" v-model="password" fluid :feedback="false" />
            <label for="password">Senha</label>
          </FloatLabel>

          <Button label="Entrar" class="w-full" @click="handleLogin" />

        </div>

        <Divider />

        <div class="register">
          Não tem uma conta?

          <a href="#" @click.prevent="goToRegister">
            Criar conta
          </a>
        </div>
      </template>

    </Card>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { Card, FloatLabel, InputText, Password, Divider } from 'primevue';
import Button from 'primevue/button'
import { useRouter } from 'vue-router';
import { useToast } from 'primevue/usetoast';
import AuthService from '../services/auth.service';


const router = useRouter();
const toast = useToast();

const email = ref('');
const password = ref('');

const goToRegister = () => {
  router.push('/cadastro');
}

const normalizeEmail = (value) => value.trim().toLowerCase();

const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

onMounted(() => {
  const registered = router.currentRoute.value.query.registered === 'true';
  if (registered) {
    toast.add({ severity: 'success', summary: 'Sucesso', detail: 'Registro bem-sucedido! Faça login.', life: 3000 });
    router.replace({ query: null });
  }

  const loggedOut = router.currentRoute.value.query.loggedOut === 'true';
  if (loggedOut) {
    toast.add({ severity: 'success', summary: 'Logout', detail: 'Logout realizado! Volte sempre.', life: 3000 });
    router.replace({ query: null });
  }

});

const handleLogin = async () => {
  try {

    if (!email.value || !password.value) {
      toast.add({ severity: 'warn', summary: 'Aviso', detail: 'Por favor, preencha todos os campos.', life: 3000 });
      return;
    }

    if (!isValidEmail(email.value)) {
      toast.add({ severity: 'warn', summary: 'Aviso', detail: 'Por favor, insira um email válido.', life: 3000 });
      return;
    }

    const response = await AuthService.signIn({
      login: normalizeEmail(email.value),
      password: password.value,
    })

    localStorage.setItem('token', response.token)
    if (response.user) {
      localStorage.setItem('user', JSON.stringify(response.user))
    }

    router.push('/receitas')
  } catch (error) {
    if(error.status === 400) {
      toast.add({ severity: 'warn', summary: 'Aviso', detail: 'Email ou senha inválidos. Tente novamente.', life: 3000 });
      return;
    }

    toast.add({ severity: 'error', summary: 'Erro', detail: 'Ocorreu um erro ao tentar fazer login. Tente novamente mais tarde.', life: 3000 });
  }
}



</script>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;

  background:
    linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)),
    url('https://images.unsplash.com/photo-1556911220-bff31c812dba?q=80&w=1974');
  background-size: cover;
  background-position: center;
}

.login-card {
  width: 420px;
  border-radius: 32px;
}

.logo-area {
  text-align: center;
  margin-bottom: 2rem;
}

.logo-box {
  width: 70px;
  height: 70px;
  border-radius: 20px;
  background: #2563eb;
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 0 auto 1rem;
  color: #fff;
  font-size: 1.5rem;
}

.logo-area h1 {
  margin: 0;
  color: #2563eb
}

.logo-area p {
  color: #6b7280;
}

.form-area {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.register {
  text-align: center;
  margin-top: 1.5rem;
  color: #6b7280;
}
</style>