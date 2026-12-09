import { env } from "@/lib/config/env";
import type { DataProvider } from "@/lib/data/repositories/interfaces";
import { createMockDataProvider } from "./providers/mock";
import { createMongoDataProvider } from "./providers/mongodb";

let cachedProvider: DataProvider | null = null;

export function getDataProvider(): DataProvider {
  if (cachedProvider) return cachedProvider;
  const provider =
    env.DATA_PROVIDER === "mongodb"
      ? createMongoDataProvider()
      : createMockDataProvider();
  cachedProvider = provider;
  return provider;
}
