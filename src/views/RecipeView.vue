<template>
  <div class="recipe-view">
    <Toast />    
    <ConfirmPopup />
   <Header 
    @logout="handleLogout"
   />
   <main class="main-content">
    <div class="page-header">
      <h1 class="page-title">Minhas Receitas</h1>

      <RecipeFilters    
        v-model:search="search" 
        @new-recipe="handleNewRecipe"          
      />   

    </div>
    
    <div class="recipe-grid">
      <RecipeCard 
        v-for="recipe in recipes" 
        :key="recipe.id"
        :recipe="recipe" 
        @edit="handleEdit" 
        @delete="handleDelete" 
        @print="handlePrint" 
      />

      <div class="add-card" v-if="recipes.length === 0" @click="handleNewRecipe">
        <div class="add-icon"> <i class="pi pi-plus" /> </div>
        <p class="add-title">Nova Receita</p>
        <p class="add-subtitle">Comece algo delicioso</p>
      </div>      

    </div>

    <div class="paginator-container" v-if="totalRecords > rowsPerPage">
        <Paginator 
          :first="(page - 1) * rowsPerPage" 
          :rows="rowsPerPage" 
          :totalRecords="totalRecords" 
          @page="onPageChange" 
        />
      </div>
   </main>

   <RecipeDialog 
      v-model="dialogVisible" 
      :mode="dialogMode"
      :recipe="selectedRecipe"
      :categories="categories"
      @saved="handleDialogSave"
   />

  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import Header from '@/components/Header.vue';
import RecipeFilters from '@/components/RecipeFilters.vue';
import RecipeCard from '../components/RecipeCard.vue';
import recipeService from '@/services/recipe.service'
import categoryService from '@/services/category.service'

import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';
import { useRouter } from 'vue-router';
import RecipeDialog from '@/components/RecipeDialog.vue';
import Paginator from 'primevue/paginator';

import { generatePrintTemplate } from '@/helpers/generatePrintTemplate';

const confirm = useConfirm();

const toast = useToast();
const router = useRouter();
const search = ref('');
const recipes = ref([]);
const categories = ref([]);

const page = ref(1);
const rowsPerPage = ref(9);
const totalRecords = ref(0);

const dialogVisible = ref(false);
const selectedRecipe = ref(null);
const dialogMode = ref('edit');

let searchDebounce = null;

watch(search, async () => {
  page.value = 1;
  if (searchDebounce) clearTimeout(searchDebounce);

  searchDebounce = setTimeout(async () => {
    await loadRecipes();
  }, 500);
});


const handleNewRecipe = () => {
  dialogVisible.value = true;
  dialogMode.value = 'create';
  selectedRecipe.value = null;
};

const handleLogout = async () => {
  localStorage.removeItem('token'); 
  localStorage.removeItem('user');

  router.push({ path: '/', query: { loggedOut: 'true' } });

};

const handleEdit = (recipe) => {
  dialogVisible.value = true;
  dialogMode.value = 'edit';
  selectedRecipe.value = recipe;
};

const handleDelete = (idRecipe) => {
  confirm.require({
    message: 'Tem certeza que deseja excluir esta receita?',
    header: 'Confirmação de Exclusão',
    icon: 'pi pi-exclamation-triangle',
    acceptLabel: 'Sim',
    rejectLabel: 'Cancelar',
    rejectProps: {
      label: 'Cancel',
      severity: 'secondary',
      outlined: true
    },
    accept: async () => {
      try {
        await recipeService.deleteRecipe(Number(idRecipe));
        toast.add({ severity: 'success', summary: 'Receita Excluída', detail: 'A receita foi excluída com sucesso.' });
        await loadRecipes();
      } catch (error) {

        if(error.status === 404) {
          toast.add({ severity: 'warn', summary: 'Receita Não Encontrada', detail: 'A receita que você tentou excluir não foi encontrada. Ela pode já ter sido excluída.', life: 3000 });
          return;
        }
        toast.add({ severity: 'error', summary: 'Erro ao Excluir', detail: 'Ocorreu um erro ao tentar excluir a receita. Por favor, tente novamente.', life: 3000 });
      }
    }
  });
};


const handlePrint = (recipe) => {
  const printWindow = window.open('', '_blank');
  printWindow.document.write(generatePrintTemplate(recipe));
  printWindow.document.close();
  printWindow.focus();
  printWindow.print();
};

const onPageChange = async (event) => {
  page.value = event.page + 1;
  rowsPerPage.value = event.rows;
  await loadRecipes();
};

const loadRecipes = async () => {
  try {
    const data = await recipeService.getRecipes(page.value, rowsPerPage.value, search.value.trim());
    recipes.value = data.recipes || [];
    totalRecords.value = data.pagination?.total || 0;
  } catch (error) {
    recipes.value = [];
    totalRecords.value = 0;
    
    if (error.status === 500) {
      toast.add({ 
        severity: 'error', 
        summary: 'Erro Interno', 
        detail: 'Ocorreu um erro no servidor. Por favor, tente novamente mais tarde.' 
      });
    } 
  }
};

const loadCategories = async () => {
  try {
    const data = await categoryService.getCategories();
    categories.value = data.categories || [];
  } catch (error) {
    categories.value = [];
  }
};

const handleDialogSave = async () => {
  await loadRecipes();

  const isEditMode = dialogMode.value === 'edit';

  toast.add({ 
    severity: 'success', 
    summary: isEditMode ? 'Receita Atualizada' : 'Receita Criada', 
    detail:  isEditMode ? 'A receita foi atualizada com sucesso.' : 'A receita foi criada com sucesso.',
    life: 3000 
  });
};

const init = async () => {
  await Promise.all([loadRecipes(), loadCategories()]);
}

init();



</script>

<style scoped>
.recipe-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: #f7f9fb;
  font-family: "Poppins", sans-serif;
}

.main-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
  padding: 2.5rem 2rem;
  padding-bottom: 4rem;
}

.page-header {
  display: flex;
  flex-direction: column;
  gap: .5rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .page-header {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
}

.page-title {
  font-size: 40px;
  font-weight: 700;
  color: #333;
  letter-spacing: -0.02em;
  margin: 0;
}

.recipe-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
}

@media (min-width: 576px) {
  .recipe-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
 
@media (min-width: 1024px) {
  .recipe-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
 
@media (min-width: 1280px) {
  .recipe-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

.add-card {
  border: 2px dashed #c2c6d6;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2.5rem;
  gap: 1rem;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.5);
  transition: border-color 0.2s;
  min-height: 200px;
}
 
.add-card:hover {
  border-color: #2170e4;
}
 
.add-icon {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(33, 112, 228, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #0058be;
  transition: transform 0.2s;
}
 
.add-icon .pi {
  font-size: 2.5rem;
}
 
.add-card:hover .add-icon {
  transform: scale(1.1);
}
 
.add-title {
  font-size: 20px;
  font-weight: 600;
  color: #191c1e;
  margin: 0;
}
 
.add-subtitle {
  font-size: 16px;
  color: #424754;
  margin: 0;
}

.paginator-container {
  margin-top: 2rem;
  display: flex;
  justify-content: center;
}

</style>