import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Evidence records",
  "Browse the claim records behind the inventory's figures: the source document, the activity, the method and the result.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
