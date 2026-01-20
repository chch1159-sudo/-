import { SignedIn, SignedOut } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import Image from "next/image";
import { getPosts } from "@/db/crud";
import Hero from "@/components/Hero";

export default async function Home() {
  const user = await currentUser();
  const posts = await getPosts();

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] p-8 max-w-6xl mx-auto space-y-16">
      <Hero />

      <div className="w-full text-center space-y-12">

        <SignedIn>
          <div className="p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-blue-200 dark:border-blue-900 shadow-xl space-y-6 transition-all">
            {user && (
              <div className="flex items-center gap-4 text-left">
                <div className="relative h-16 w-16">
                  <Image
                    src={user.imageUrl}
                    alt={user.firstName || "User"}
                    fill
                    className="rounded-full object-cover border-2 border-blue-50 dark:border-blue-900 shadow-sm"
                  />
                </div>
                <div>
                  <h2 className="text-xl font-bold">
                    Hello, {user.firstName || "there"}! 👋
                  </h2>
                  <p className="text-zinc-500 dark:text-zinc-400 text-sm">
                    {user.emailAddresses[0].emailAddress}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="space-y-4 text-left">
            <h2 className="text-2xl font-bold px-2">Latest Novels</h2>
            <div className="grid gap-4">
              {posts && posts.length > 0 ? (
                posts.map((post) => (
                  <div key={post.id} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                    <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 line-clamp-2">{post.content}</p>
                    <div className="mt-4 flex items-center justify-between text-xs text-zinc-400">
                      <span>By {post.author_name}</span>
                      <span>{new Date(post.created_at!).toLocaleDateString()}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center text-zinc-500 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-300 dark:border-zinc-700">
                  No novels found. Start writing!
                </div>
              )}
            </div>
          </div>
        </SignedIn>

        <SignedOut>
          <div className="p-12 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl space-y-6 transition-all hover:shadow-2xl">
            <div className="h-16 w-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl">🔒</span>
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Authentication Required</h2>
              <p className="text-zinc-500 dark:text-zinc-400">
                Please sign in to view and create your novels.
              </p>
            </div>
          </div>
        </SignedOut>
      </div>
    </div>
  );
}
