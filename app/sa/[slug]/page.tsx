import { metadataFor, pageFor, paramsFor } from "@/components/CountryPage";

export const dynamicParams = false;
export const generateStaticParams = paramsFor("sa");
export const generateMetadata = metadataFor("sa");
export default pageFor("sa");
