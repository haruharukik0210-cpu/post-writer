import { posts } from "#site/content"

export default function BlogPage() {

    const postList = posts;
    console.log(postList);
    return (
        <div>
            <div>Blog Page</div>
        </div>
    )
}