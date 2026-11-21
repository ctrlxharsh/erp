import "server-only";
import { type Context, createAccessStore, createNeonStorage, memoizeAccessStore } from "@erp/api";
import { cookies } from "next/headers";
import { cache } from "react";
import { createAuthAdmin } from "@/lib/auth/admin";
import { auth } from "@/lib/auth/server";
import { getDb } from "@/lib/db";
import { createEmailSender } from "@/lib/email";

let storage: ReturnType<typeof createNeonStorage> | undefined;
function getStorage() {
  storage ??= createNeonStorage("uploads");
  return storage;
}

export const ACTIVE_SCHOOL_COOKIE = "erp_school";

/** Builds the API context for a request: the signed-in user (if any) and the chosen school. */
async function buildContext(): Promise<Context> {
  const [{ data: session }, cookieStore] = await Promise.all([auth.getSession(), cookies()]);
  const user = session?.user
    ? { id: session.user.id, email: session.user.email, name: session.user.name }
    : null;
  return {
    db: getDb(),
    storage: getStorage(),
    authAdmin: createAuthAdmin(),
    email: createEmailSender(),
    // Access lookups are remembered for this request only, so one page does not repeat them.
    store: memoizeAccessStore(createAccessStore(getDb())),
    user,
    activeSchoolId: cookieStore.get(ACTIVE_SCHOOL_COOKIE)?.value ?? null,
  };
}

/** Server Components share one context (and one session lookup) per request. */
export const getRequestContext = cache(buildContext);

/** For the HTTP handler: a fresh context per request. */
export const createContext = buildContext;
