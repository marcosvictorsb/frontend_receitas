<template>
  
    <Card class="recipe-card">

      <template #header>
        <div class="card-image-wrap">
          <img src="/recipe_default.avif" alt="imagem padrão" class="card-image"/>
          <Tag :value="recipe.preparation_time_minutes + ' min'" icon="pi pi-clock" class="time-tag"  />
        </div>
      </template>

      <template #content>
        <h3 class="recipe-name">{{ recipe.name }}</h3>
        <div class="tag-list">
          <Tag
          :value="recipe.name_category || 'Sem Categoria'"
          severity="info"
          class="category-tag"
          />
        </div>
      </template>

      <template #footer>
        <Divider />
        <div class="card-footer">
          <div class="card-actions-left">
            <Button 
              icon="pi pi-pencil" 
              severity="secondary" 
              v-tooltip.top="'Editar Receita'" 
              @click="$emit('edit', recipe, $event)" 
            />
            <Button 
              icon="pi pi-trash" 
              severity="danger" 
              v-tooltip.top="'Excluir Receita'" 
              @click="$emit('delete', recipe.id, $event)"
            />

          </div>

          <Button 
            icon="pi pi-print" 
            severity="secondary" 
            v-tooltip.top="'Imprimir Receita'" 
            @click="$emit('print', recipe, $event)" 
          />
        </div>
      </template>
    </Card>
</template>
<script setup>

import { Button, Tag, Card, Divider } from 'primevue';

defineProps({
  recipe: {
    type: Object,
    required: true
  }
});

defineEmits(['edit', 'delete', 'print']);
</script>
<style scoped>


 

.recipe-card {
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.recipe-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
}

.card-image-wrap {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.recipe-card:hover .card-image {
  transform: scale(1.05);
}

.time-tag {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
}

.recipe-name {
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.tag-list {
  margin-top: .5rem;
  display: flex;
  gap: .5rem;
}

.recipe-tag {
  font-size: 13px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 1rem;
  padding-top: 1rem;
}


.card-actions-left {
  display: flex;
  gap: .5rem;
}



</style>