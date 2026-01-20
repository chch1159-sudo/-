"use server";

import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createPost as createPostInDb, deletePost as deletePostFromDb, getPosts as getPostsFromDb, getPostById } from "@/db/crud";

export async function createPost(formData: FormData) {
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title || !content) throw new Error("Missing fields");

    await createPostInDb({
        title,
        content,
        author_id: user.id,
        author_name: user.firstName || "Anonymous",
        author_image: user.imageUrl,
    });

    revalidatePath("/board");
    redirect("/board");
}

export async function deletePost(postId: number) {
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const post = await getPostById(postId);
    if (!post) throw new Error("Post not found");
    if (post.author_id !== user.id) throw new Error("Forbidden");

    await deletePostFromDb(postId);

    revalidatePath("/board");
    redirect("/board");
}

export async function getPosts() {
    return await getPostsFromDb();
}

export async function getPost(id: number) {
    return await getPostById(id);
}
