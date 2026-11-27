import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Ask about the emissions",
  "Ask questions about Pakistan's greenhouse-gas emissions and get answers worked from the published inventory.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
