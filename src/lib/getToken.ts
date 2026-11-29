export const dynamic = "force-dynamic";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export const getToken = async () => {
  const { token } = await auth.api.getToken({
    headers: await headers(),
  });

  return token;
};