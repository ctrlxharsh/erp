import "server-only";
import { createCaller } from "@erp/api";
import { cache } from "react";
import { getRequestContext } from "./context";

/** Calls the API directly from Server Components (no HTTP hop). Permission checks still run. */
export const getServerApi = cache(async () => createCaller(await getRequestContext()));
