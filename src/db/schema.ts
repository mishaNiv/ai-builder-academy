import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
  vector,
} from "drizzle-orm/pg-core";

export const user = pgTable("user", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  emailVerified: boolean("emailVerified").notNull().default(false),
  image: text("image"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const course = pgTable("courses", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 160 }).notNull().unique(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description").notNull(),
  status: varchar("status", { length: 32 }).notNull().default("draft"),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const lesson = pgTable("lessons", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseId: uuid("courseId").notNull().references(() => course.id, { onDelete: "cascade" }),
  slug: varchar("slug", { length: 160 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  summary: text("summary").notNull(),
  contentRef: varchar("contentRef", { length: 255 }).notNull(),
  position: integer("position").notNull(),
  status: varchar("status", { length: 32 }).notNull().default("draft"),
});

export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("userId").notNull().references(() => user.id, { onDelete: "cascade" }),
    lessonId: uuid("lessonId").notNull().references(() => lesson.id, { onDelete: "cascade" }),
    completedAt: timestamp("completedAt"),
    lastViewedAt: timestamp("lastViewedAt").notNull().defaultNow(),
  },
  (table) => ({
    userLesson: index("lesson_progress_user_lesson_idx").on(table.userId, table.lessonId),
  }),
);

export const courseChunk = pgTable("course_chunks", {
  id: uuid("id").primaryKey().defaultRandom(),
  courseId: varchar("courseId", { length: 160 }).notNull(),
  lessonId: varchar("lessonId", { length: 160 }).notNull(),
  lessonSlug: varchar("lessonSlug", { length: 160 }).notNull(),
  lessonTitle: varchar("lessonTitle", { length: 255 }).notNull(),
  sectionId: varchar("sectionId", { length: 160 }).notNull(),
  sectionTitle: varchar("sectionTitle", { length: 255 }).notNull(),
  chunkIndex: integer("chunkIndex").notNull(),
  content: text("content").notNull(),
  embedding: vector("embedding", { dimensions: 1536 }),
  contentVersion: varchar("contentVersion", { length: 64 }).notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});
