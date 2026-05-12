import apiV1 from "@/api/v1";

class AuthService {
  async signUp({ name, login, password }: { name: string; login: string; password: string }) {
    const response = await apiV1.post('/auth/signup', { name, login, password });
    return response.data;
  }

  async signIn({ login, password }: { login: string; password: string }) {
    const response = await apiV1.post('/auth/signin', { login, password });
    return response.data;
  }
}

export default new AuthService();