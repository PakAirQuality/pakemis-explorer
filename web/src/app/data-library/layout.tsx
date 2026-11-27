import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Data library",
  "The source files and compiled tables behind Pakistan's greenhouse-gas inventory, with their licences and provenance.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
