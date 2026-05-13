import apiV1 from "@/api/v1";

class RecipeService {
  async getRecipes(page: number = 1, limit: number = 9, search: string = '') {
    const response = await apiV1.get('/recipes', {
      params: {
        page, limit, search
      }
    });
    return response.data;
  }

  async deleteRecipe(id: number) {
    await apiV1.delete(`/recipes/${id}`);
  }

  async createRecipe(payload: {
    name: string;
    preparation_time_minutes: number;
    servings: number;
    preparation_method: string[];
    ingredients: string[];
    id_category: number;
  }) {
    const response = await apiV1.post('/recipes', payload);
    return response.data;
  }

  async updateRecipe(id: number, payload: {
    name: string;
    preparation_time_minutes: number;
    servings: number;
    preparation_method: string[];
    ingredients: string[];
    id_category: number;
  }) {
    const response = await apiV1.put(`/recipes/${id}`, payload);
    return response.data;
  }
}

export default new RecipeService();