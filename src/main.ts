import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura';
import 'primeicons/primeicons.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.dark',
        }
    },
    locale: {
        weak: 'Fraco',
        medium: 'Médio',
        strong: 'Forte',
        passwordPrompt: 'Digite uma senha',
    }
});

import ToastService from 'primevue/toastservice';
import Tooltip from 'primevue/tooltip';
import Toast from 'primevue/toast'
import ConfirmationService from 'primevue/confirmationservice';
import ConfirmPopup from 'primevue/confirmpopup';

app.use(ToastService);
app.use(ConfirmationService);

app.directive('tooltip', Tooltip);

app.component('ConfirmPopup', ConfirmPopup);
app.component('Toast', Toast)

app.mount('#app')
