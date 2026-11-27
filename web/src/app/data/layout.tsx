import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Data",
  "Chart Pakistan's greenhouse-gas emissions by period, sector and gas, with every figure traced to its source.",
);

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
