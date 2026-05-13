import apiV1 from "@/api/v1";

class RecipeService {
  async getRecipes() {
    const response = await apiV1.get('/recipes');
    return response.data;
  }

  async deleteRecipe(id: number) {
    await apiV1.delete(`/recipes/${id}`);
  }
}

export default new RecipeService();