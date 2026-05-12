<template>
  <div class="recipe-view">    
   <Header />
   <main class="main-content">
    <div class="page-header">
      <h1 class="page-title">Minhas Receitas</h1>

      <RecipeFilters    
        v-model:search="search" 
        @new-recipe="handleNewRecipe" 
        @logout="handleLogout" 
      />   

    </div>
    
    <div class="recipe-grid">
      <RecipeCard 
        v-for="recipe in filteredRecipes" 
        :key="recipe.id"
        :recipe="recipe" 
        @edit="handleEdit" 
        @delete="handleDelete" 
        @print="handlePrint" 
      />

      <div class="add-card">
        <div class="add-icon"> <i class="pi pi-plus" /> </div>
        <p class="add-title">Nova Receita</p>
        <p class="add-subtitle">Comece algo delicioso</p>
      </div>
    </div>
    

   </main>
  </div>
</template>

<script setup>
import { Button, IconField, InputText, InputIcon, Tag, Card, Divider } from 'primevue';
import Header from '@/components/Header.vue';
import RecipeFilters from '@/components/RecipeFilters.vue';
import { ref, computed } from 'vue';
import RecipeCard from '../components/RecipeCard.vue';


const search = ref('');

const recipes = ref([
  {
    id: 1,
    category: 'Doce',
    name: 'Bolo de Chocolate',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba',
    preparation_time_minutes: 60,
    ingredients: [
      { name: 'Farinha de trigo', quantity: '2 xícaras' },
      { name: 'Açúcar', quantity: '1 xícara' },
      { name: 'Cacau em pó', quantity: '1/2 xícara' },
      { name: 'Ovos', quantity: '3 unidades' },
      { name: 'Leite', quantity: '1 xícara' },
    ],
    servings: 8,    
  },
  {
    id: 2,
    category: 'Salgada',
    name: 'Lasagna',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba',
    preparation_time_minutes: 90,
    ingredients: [
      { name: 'Massa para lasanha', quantity: '500g' },
      { name: 'Molho de tomate', quantity: '2 xícaras' },
      { name: 'Queijo mussarela', quantity: '300g' },
      { name: 'Carne moída', quantity: '400g' },
      { name: 'Cebola', quantity: '1 unidade' },
    ],
    servings: 6,
  },{
    id: 3,
    category: 'Doce',
    name: 'Pudim de Leite',
    image: 'https://images.unsplash.com/photo-1600891964599-f61ba',
    preparation_time_minutes: 120,
    ingredients: [
      { name: 'Leite condensado', quantity: '1 lata' },
      { name: 'Leite', quantity: '2 latas' },
      { name: 'Ovos', quantity: '3 unidades' },
      { name: 'Açúcar', quantity: '1 xícara' },
    ],
    servings: 8,
  }

]
);


const filteredRecipes = computed(() => {
  if (!search.value) {
    return recipes.value;
  }
  return recipes.value.filter(recipe =>
    recipe.title.toLowerCase().includes(search.value.toLowerCase())
  );
});


const handleNewRecipe = () => {};
const handleLogout = () => {};
const handleEdit = (recipe) => {};
const handleDelete = (recipe) => {};
const handlePrint = (recipe) => {};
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

</style>