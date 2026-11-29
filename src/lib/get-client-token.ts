"use client";

import { authClient } from "@/lib/auth-client";

export const getClientToken = async () => {
  const { data, error } = await authClient.token()

  return data?.token;
};