import { supabase } from './supabase';

export interface Post {
    id?: number;
    title: string;
    content: string;
    author_id: string;
    author_name: string;
    author_image?: string;
    created_at?: string;
}

// Create
export async function createPost(post: Post) {
    const { data, error } = await supabase
        .from('posts')
        .insert([post])
        .select();

    if (error) throw error;
    return data[0];
}

// Read (All)
export async function getPosts() {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
}

// Read (One)
export async function getPostById(id: number) {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single();

    if (error) throw error;
    return data;
}

// Update
export async function updatePost(id: number, updates: Partial<Post>) {
    const { data, error } = await supabase
        .from('posts')
        .update(updates)
        .eq('id', id)
        .select();

    if (error) throw error;
    return data[0];
}

// Delete
export async function deletePost(id: number) {
    const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);

    if (error) throw error;
    return true;
}
