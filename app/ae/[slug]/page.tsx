import { metadataFor, pageFor, paramsFor } from "@/components/CountryPage";

export const dynamicParams = false;
export const generateStaticParams = paramsFor("ae");
export const generateMetadata = metadataFor("ae");
export default pageFor("ae");
