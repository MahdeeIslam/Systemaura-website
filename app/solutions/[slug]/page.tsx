import { routes } from "@/components/GuidePage";
const route = routes("solutions");
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
