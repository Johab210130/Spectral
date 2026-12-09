import { getDataProvider } from "@/lib/data";
import { publicationSchema } from "@/lib/validation/schemas";
import { createItemHandlers } from "@/lib/api/crud-handler";

export const { GET, PUT, DELETE } = createItemHandlers(
  () => getDataProvider().publications,
  publicationSchema.partial()
);
