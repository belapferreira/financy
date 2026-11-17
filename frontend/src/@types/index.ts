export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
}

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterResponse {
  register: {
    token: string;
    refreshToken: string;
    user: User;
  };
}

export interface LoginResponse {
  login: {
    token: string;
    refreshToken: string;
    user: User;
  };
}

export interface Category {
  id: string;
  title: string;
  description?: string;
  icon: string;
  color: string;
  transactionsCount: number;
}
