export interface User {
  id: string;
  email: string;
  password: string;
}

const users = new Map<string, User>();

export function clearUsers() {
  users.clear();
}

export function findUserByEmail(email: string): User | undefined {
  return users.get(email.toLowerCase());
}

export function createUser(email: string, password: string): User {
  const normalizedEmail = email.toLowerCase();
  const user: User = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    password
  };
  users.set(normalizedEmail, user);
  return user;
}
