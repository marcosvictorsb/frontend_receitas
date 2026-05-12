<template>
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
            <InputText id="email" v-model="email" fluid />
            <label for="email">Email</label>
          </FloatLabel>

          <FloatLabel>
            <Password id="password" type="password" v-model="password" fluid />
            <label for="password">Senha</label>
          </FloatLabel>

          <Button label="Entrar" class="w-full" />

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
import { ref } from 'vue';
import { Card, FloatLabel, InputText, Password, Divider } from 'primevue';
import Button from 'primevue/button'
import { useRouter } from 'vue-router';
const router = useRouter();

const email = ref('');
const password = ref('');

const goToRegister = () => {
  router.push('/cadastro');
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