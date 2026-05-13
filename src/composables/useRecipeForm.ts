import { reactive } from 'vue'

export function useRecipeForm() {
  const form = reactive({
    id_category: null as number | null,
    name: '',
    preparation_time_minutes: null as number | null,
    servings: null as number | null,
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