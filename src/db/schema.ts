import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";

export const posts = pgTable("posts", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    content: text("content").notNull(),
    authorId: text("author_id").notNull(),
    authorName: text("author_name").notNull(),
    authorImage: text("author_image"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});
