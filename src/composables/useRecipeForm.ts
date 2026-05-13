import { reactive } from 'vue'

export function useRecipeForm() {
  const form = reactive({
    name_category: null,
    name: null,
    preparation_time_minutes: null,
    servings: null,
    preparation_method: [''],
    ingredients: [''],
  })

  const categorias = [
    'Alimentação Saudável',
    'Aves',
    'Bebidas',
    'Massas',
    'Sobremesas',
  ]

  function addIngrediente() {
    form.ingredients.push('')
  }

  function removeIngrediente(index: number) {
    form.ingredients.splice(index, 1)
  }

  function addEtapa() {
    form.preparation_method.push('')
  }

  function removeEtapa(index: number) {
    form.preparation_method.splice(index, 1)
  }

  return {
    form,
    categorias,
    addIngrediente,
    removeIngrediente,
    addEtapa,
    removeEtapa,
  }
}