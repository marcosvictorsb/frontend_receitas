<template>
<div class="page-actions">
    <IconField>
      <InputIcon class="pi pi-search" />
      <InputText 
        :modelValue="search" 
        placeholder="Buscar receitas..." 
        class="search-input" size="large"
        @update:model-value="$emit('update:search', $event)"
      />
    </IconField>

    <div class="action-buttons">
      <Button label="Nova Receita" icon="pi pi-plus" severity="info" size="large" @click="$emit('new-recipe')"/>
      
    </div>
  </div> 
</template>
<script setup>
import { Button, IconField, InputText, InputIcon } from 'primevue';


defineProps({
  search: {
    type: String,
    default: ''
  }  
})


defineEmits(['update:search', 'new-recipe'])

</script>
<style scoped>
.page-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
}


@media (min-width: 768px) {
  .page-actions {
    flex-direction: row;
    align-items: center;
    width: auto;
  }
}
.search-input {
  width: 100%;
}

.action-buttons {
  display: flex;
  gap: .5rem;
}

</style>