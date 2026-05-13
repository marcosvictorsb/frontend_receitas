<template>
  <Dialog
    v-model:visible="visible"
    modal
    dismissableMask
    :style="{ width: '50rem', maxHeight: '90vh' }"
    :breakpoints="{
      '1200px': '90vw',
      '768px': '95vw'
    }"
    class="recipe-dialog"
  >
    <template #container>
      <div class="recipe-container">

        <div class="hero">
          <img
            src="https://images.unsplash.com/photo-1490645935967-10de6ba17061"
            alt=""
          />

          <div class="overlay"></div>

          <div class="hero-content">
            <h1>{{ titleDialog }}</h1>
            <p>
              Compartilhe seu segredo culinário com o mundo
            </p>
          </div>
        </div>

        <div class="content">

          <FloatLabel class="field">
            <InputText
              v-model="form.name"
              fluid
            />
            <label for="form.name" >Nome da Receita</label>
          </FloatLabel>

          <div class="grid">
            <FloatLabel class="field">
              <InputNumber
                v-model="form.preparation_time_minutes"
                fluid
              />
              <label for="form.preparation_time_minutes">Tempo de preparo (minutos)</label>
            </FloatLabel>

            <FloatLabel class="field">
              <InputNumber
                v-model="form.servings"
                fluid
              />
              <label for="form.servings">Porções</label>
            </FloatLabel>
          </div>

          <FloatLabel class="field">
            <label for="form.id_category">Categoria</label>

            <Select
              v-model="form.id_category"
              :options="props.categories"
              optionLabel="name"
              optionValue="id"
              placeholder="Selecione a categoria"
              fluid
            />
            </FloatLabel>

          <section class="section">
            <div class="section-header">
              <h2>Ingredientes</h2>

              <Button
                label="Adicionar"
                icon="pi pi-plus"
                text
                @click="addIngrediente"
              />
            </div>

            <div
              v-for="(ingrediente, index) in form.ingredients"
              :key="index"
              class="dynamic-row"
            >
              <InputText
                v-model="form.ingredients[index]"
                fluid
              />

              <Button
                icon="pi pi-trash"
                severity="danger"
                text
                @click="removeIngrediente(index)"
              />
            </div>
          </section>

          <section class="section">
            <div class="section-header">
              <h2>Modo de preparo</h2>

              <Button
                label="Adicionar"
                icon="pi pi-plus"
                text
                @click="addEtapa"
              />
            </div>

            <div
              v-for="(etapa, index) in form.preparation_method"
              :key="index"
              class="step-row"
            >
              <div class="step-index">
                {{ index + 1 }}
              </div>

              <Textarea
                v-model="form.preparation_method[index]"
                rows="3"
                fluid
              />

              <Button
                icon="pi pi-trash"
                severity="danger"
                text
                @click="removeEtapa(index)"
              />
            </div>
          </section>

          <div class="actions">
            <Button
              label="Cancelar"
              severity="secondary"
              outlined
              @click="visible = false"
            />

            <Button
              label="Salvar Receita"
              icon="pi pi-save"
              @click="salvar"
            />
          </div>

        </div>

      </div>
    </template>
  </Dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Dialog, InputText, InputNumber, Select, Textarea, Button, FloatLabel, Divider } from 'primevue'
import { useRecipeForm } from '../composables/useRecipeForm'
import recipeService from '@/services/recipe.service'

const {
  form,
  categorias,
  addIngrediente,
  removeIngrediente,
  addEtapa,
  removeEtapa,
} = useRecipeForm()


const visible = ref(false)
const titleDialog = ref('Nova Receita')


const props = defineProps({
  modelValue: {
    type: Boolean,
    required: true
  },
  mode: {
    type: String,
    default: 'edit'
  },
  recipe: {
    type: Object,
    default: null
  },
  categories: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['update:modelValue', 'saved'])


watch(
  () => props.modelValue,
  (value) => {
    visible.value = value
  },
  { immediate: true }
)

watch(visible, (value) => {
  emit('update:modelValue', value)
})



watch(
  () => props.recipe,
  () => {
    if(props.mode === 'edit' && props.recipe) {
      titleDialog.value = 'Editar Receita'
      fillFormFromRecipe()
    }

    if(props.mode === 'create') {
      titleDialog.value = 'Nova Receita'
      resetForm()
    }
  },
  { immediate: true }
)


const fillFormFromRecipe = () => {
  if (props.recipe) {
    form.name = props.recipe.name
    form.preparation_time_minutes = props.recipe.preparation_time_minutes
    form.servings = props.recipe.servings
    form.id_category = props.recipe.id_category
    form.ingredients = [...props.recipe.ingredients]
    form.preparation_method = [...props.recipe.preparation_method]
  } else {
    form.name = ''
    form.preparation_time_minutes = null
    form.servings = null
    form.id_category = null
    form.ingredients = ['']
    form.preparation_method = ['']
  }
}

const resetForm = () => {
  form.name = ''
  form.preparation_time_minutes = 0
  form.servings = 0
  form.ingredients = ['']
  form.preparation_method = ['']
  form.id_category = null
}

const sanitizeList = (list: string[]) => {
  const clean = list.map(i => String(i).trim()).filter(Boolean)
  return clean.length ? clean : ['']
}

const salvar = async () => {
  const payload = {
    name: form.name,
    preparation_time_minutes: Number(form.preparation_time_minutes),
    servings: Number(form.servings),
    id_category: Number(form.id_category),
    ingredients: sanitizeList(form.ingredients),
    preparation_method: sanitizeList(form.preparation_method)
  }

  if(props.mode === 'create') {
    await recipeService.createRecipe(payload)
    emit('saved', payload)
  }else if(props.mode === 'edit' && props.recipe) {
    await recipeService.updateRecipe(props.recipe.id, payload)
    emit('saved', payload)
  }

  
  visible.value = false
}

</script>

<style scoped>
.recipe-container {
  overflow: hidden;
  border-radius: 24px;
  background: white;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}

.hero {
  height: 200px;
  position: relative;
}

.hero img {
  width: 100%;
  height: 100%;
  object-fit: cover; 
  
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to top,
    rgba(0,0,0,0.7),
    rgba(0,0,0,0.2)
  );
}

.hero-content {
  position: absolute;
  left: 32px;
  bottom: 32px;
  color: white;
}

.content {
  padding: 2rem;
  overflow-y: auto;
  max-height: calc(90vh - 200px);
}

.grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: .5rem;
  margin-bottom: 1.5rem;
}

.section {
  margin-top: 2rem;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.dynamic-row,
.step-row {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.step-index {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #e0e7ff;

  display: flex;
  align-items: center;
  justify-content: center;

  font-weight: bold;
}

.actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;

  margin-top: 2rem;
}

@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr;
  }

  .dynamic-row,
  .step-row {
    flex-direction: column;
  }
}
</style>