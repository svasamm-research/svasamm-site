import GlobalPage, { globalMetadata } from "@/components/GlobalPage";

export const metadata = globalMetadata("uk");

export default function Page() {
  return <GlobalPage slug="uk" />;
}
