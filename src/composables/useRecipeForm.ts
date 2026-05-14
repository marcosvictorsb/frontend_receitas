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

  function addIngredients() {
    form.ingredients.push('')
  }

  function removeIngredients(index: number) {
    form.ingredients.splice(index, 1)
  }

  function addStep() {
    form.preparation_method.push('')
  }

  function removeStep(index: number) {
    form.preparation_method.splice(index, 1)
  }

  return {
    form,
    addIngredients,
    removeIngredients,
    addStep,
    removeStep,
  }
}