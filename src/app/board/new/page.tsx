import { createPost } from "../actions";

export default function NewPostPage() {
    return (
        <div className="max-w-(--max-width) mx-auto px-6 py-12">
            <div className="mb-12">
                <h1 className="text-3xl font-bold text-primary tracking-tight mb-2">Write Post</h1>
                <p className="text-secondary text-sm">Share your thoughts with the community.</p>
            </div>

            <form action={createPost} className="space-y-8">
                <div className="space-y-2">
                    <label htmlFor="title" className="text-sm font-medium text-secondary">
                        Title
                    </label>
                    <input
                        id="title"
                        name="title"
                        type="text"
                        required
                        placeholder="Enter a catchy title..."
                        className="w-full px-0 py-3 bg-transparent border-b border-border text-primary focus:border-accent outline-hidden transition-base placeholder:text-tertiary"
                    />
                </div>

                <div className="space-y-2">
                    <label htmlFor="content" className="text-sm font-medium text-secondary">
                        Content
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        required
                        rows={10}
                        placeholder="Tell your story..."
                        className="w-full px-0 py-3 bg-transparent border-b border-border text-primary focus:border-accent outline-hidden transition-base resize-none placeholder:text-tertiary"
                    />
                </div>

                <div className="flex justify-end items-center gap-4 pt-4">
                    <button
                        type="button"
                        className="text-sm font-medium text-secondary hover:text-primary transition-base px-6 py-2.5"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="bg-accent text-white px-8 py-2.5 rounded-sm font-semibold text-sm hover:bg-accent-hover transition-base shadow-md hover:-translate-y-0.5"
                    >
                        Publish
                    </button>
                </div>
            </form>
        </div>
    );
}
