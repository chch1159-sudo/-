import { getPostById } from "@/db/crud";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

export default async function PostDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const postId = parseInt(id);

    if (isNaN(postId)) notFound();

    const post = await getPostById(postId);

    if (!post) notFound();

    return (
        <div className="max-w-(--max-width) mx-auto px-6 py-12">
            <Link
                href="/board"
                className="inline-flex items-center text-sm text-tertiary hover:text-accent transition-base mb-12"
            >
                ← Back to list
            </Link>

            <article>
                <header className="mb-12">
                    <h1 className="text-4xl font-bold text-primary tracking-tight mb-6 leading-tight">
                        {post.title}
                    </h1>

                    <div className="flex items-center gap-4">
                        {post.author_image && (
                            <div className="relative h-10 w-10 border border-border rounded-full overflow-hidden">
                                <Image
                                    src={post.author_image}
                                    alt={post.author_name}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                        )}
                        <div>
                            <p className="text-sm font-medium text-primary">{post.author_name}</p>
                            <p className="text-xs text-tertiary">
                                {post.created_at ? new Date(post.created_at).toLocaleDateString() : 'N/A'} · {post.created_at ? new Date(post.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : ''}
                            </p>
                        </div>
                    </div>
                </header>

                <div className="border-b border-border my-8" />

                <div className="prose prose-zinc dark:prose-invert max-w-none">
                    <p className="text-secondary text-lg leading-relaxed whitespace-pre-wrap">
                        {post.content}
                    </p>
                </div>
            </article>
        </div>
    );
}
