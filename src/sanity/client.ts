import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "q4ed1l72",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});