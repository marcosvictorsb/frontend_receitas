import apiV1 from "@/api/v1";

class CategoryService {
  async getCategories() {
    return (await apiV1.get('/categories')).data;
  }
}

export default new CategoryService();