import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Downloads and API",
  "The inventory's data products with their digests and schema, the citation, and how to query the API.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
