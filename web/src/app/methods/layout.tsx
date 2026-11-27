import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "How the inventory is built",
  "A visual walk through how Pakistan's greenhouse-gas inventory is rebuilt from public documents: source records, activity, methods, results and their limits.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
