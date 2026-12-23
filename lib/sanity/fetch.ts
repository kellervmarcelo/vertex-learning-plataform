import "server-only";

import type { ClientReturn, QueryParams } from "next-sanity";
import { cacheLife } from "next/cache";

import { client } from "./client";

/**
 * Reads published content. Results are cached and refreshed every few minutes.
 * The result type comes from the query, through the generated sanity.types.ts.
 */
export async function sanityFetch<const Query extends string>(
  query: Query,
  params: QueryParams = {},
): Promise<ClientReturn<Query>> {
  "use cache";
  cacheLife("minutes");

  return client.fetch(query, params);
}
