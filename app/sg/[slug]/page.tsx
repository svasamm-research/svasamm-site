import { metadataFor, pageFor, paramsFor } from "@/components/CountryPage";

export const dynamicParams = false;
export const generateStaticParams = paramsFor("sg");
export const generateMetadata = metadataFor("sg");
export default pageFor("sg");
