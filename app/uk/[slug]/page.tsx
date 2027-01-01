import { metadataFor, pageFor, paramsFor } from "@/components/CountryPage";

export const dynamicParams = false;
export const generateStaticParams = paramsFor("uk");
export const generateMetadata = metadataFor("uk");
export default pageFor("uk");
