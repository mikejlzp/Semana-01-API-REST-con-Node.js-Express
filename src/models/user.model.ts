export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}

// Base de datos en memoria (temporal)
export const usersDB: User[] = [];
