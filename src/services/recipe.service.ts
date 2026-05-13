import apiV1 from "@/api/v1";

class RecipeService {
  async getRecipes() {
    const response = await apiV1.get('/recipes');
    return response.data.recipes;
  }
}

export default new RecipeService();