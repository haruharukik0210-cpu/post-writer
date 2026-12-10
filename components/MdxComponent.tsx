import { MDXContent } from "@/components/MDXContent"
import Image from "next/image";
import Callout from "@/components/Callout";

const components = {
    Image,
    Callout,
};

export default function Mdx({code}: {code: string}) {
    return (
        <div className="prose prose-xl lg:prose-xl max-w-full">
            <MDXContent code={code} components={components} />
        </div>
    )
}