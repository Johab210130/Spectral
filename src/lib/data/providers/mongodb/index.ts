import type { DataProvider } from "@/lib/data/repositories/interfaces";
import { env } from "@/lib/config/env";

/**
 * Isolated MongoDB Data Provider Adapter.
 *
 * To enable MongoDB:
 * 1. Install the official driver: `npm install mongodb`
 * 2. Set `DATA_PROVIDER=mongodb` and `MONGODB_URI=...` in `.env.local`
 * 3. Implement the collection mappings below using `MongoClient` from `mongodb`.
 */
export function createMongoDataProvider(): DataProvider {
  if (!env.MONGODB_URI) {
    throw new Error(
      "MONGODB_URI is required when DATA_PROVIDER=mongodb. See README.md for setup instructions."
    );
  }
  throw new Error(
    "MongoDB adapter is ready for connection. Install `mongodb` and wire the collections in src/lib/data/providers/mongodb/index.ts, or set DATA_PROVIDER=mock."
  );
}
