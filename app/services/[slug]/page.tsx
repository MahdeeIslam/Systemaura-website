import { routes } from "@/components/GuidePage";
const route = routes("services");
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
