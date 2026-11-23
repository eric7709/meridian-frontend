'use client';

import { useMutation } from '@tanstack/react-query';
import { DUMMY_USERS } from './dummyUsers';
import type { AuthUser, LoginRequest } from './authTypes';

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Dummy implementation. When the Spring Boot endpoint is ready, replace the
// body of this function with an inlined axios call and delete dummyUsers.ts.
async function loginRequest(data: LoginRequest): Promise<AuthUser> {
  await wait(800);

  const id = data.identifier.trim().toLowerCase();
  const match = DUMMY_USERS.find(
    (user) =>
      user.role === data.role &&
      user.password === data.password &&
      (user.identifier.toLowerCase() === id || user.email.toLowerCase() === id),
  );

  if (!match) {
    throw new Error('Incorrect ID, email or password.');
  }

  return {
    id: match.id,
    role: match.role,
    fullName: match.fullName,
    identifier: match.identifier,
  };
}

export function useLogin() {
  return useMutation<AuthUser, Error, LoginRequest>({
    mutationFn: loginRequest,
  });
}
