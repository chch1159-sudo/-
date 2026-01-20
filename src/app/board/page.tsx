import Link from "next/link";
import { getPosts } from "@/db/crud";

export default async function BoardPage() {
    const posts = await getPosts();

    return (
        <div className="max-w-(--max-width) mx-auto px-6 py-12">
            <div className="flex justify-between items-center mb-12">
                <h1 className="text-4xl font-bold text-primary tracking-tight">Mini Board</h1>
                <Link
                    href="/board/new"
                    className="bg-accent text-white px-6 py-2.5 rounded-sm font-semibold text-sm hover:bg-accent-hover transition-base shadow-md hover:-translate-y-0.5"
                >
                    + New Post
                </Link>
            </div>

            <div className="space-y-0">
                {!posts || posts.length === 0 ? (
                    <div className="py-24 text-center border border-dashed border-border rounded-lg">
                        <p className="text-tertiary">No posts yet. Be the first to share something!</p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <Link
                            key={post.id}
                            href={`/board/${post.id}`}
                            className="group block border-b border-border py-8 transition-base hover:bg-surface hover:px-6 -mx-6"
                        >
                            <h2 className="text-xl font-semibold text-primary group-hover:text-accent transition-colors mb-2">
                                {post.title}
                            </h2>
                            <div className="flex items-center gap-2 text-sm text-tertiary">
                                <span>{post.author_name}</span>
                                <span>•</span>
                                <span>{post.created_at ? new Date(post.created_at).toLocaleDateString() : 'N/A'}</span>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}
