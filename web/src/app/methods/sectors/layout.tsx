import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Sectors",
  "Each sector of Pakistan's greenhouse-gas inventory, with its sources, activity data and method.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
