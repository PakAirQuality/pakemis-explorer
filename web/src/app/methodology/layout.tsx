import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Methodology",
  "The full methodology of Pakistan's greenhouse-gas inventory: what the dataset covers, how to read the map, sector coverage by territory, the release, licences and vocabulary.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
