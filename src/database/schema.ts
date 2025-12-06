import { timestamp } from 'drizzle-orm/pg-core';
import {pgTable,uuid, text, uniqueIndex} from 'drizzle-orm/pg-core'

export const users = pgTable('users',{
  id: uuid().primaryKey().defaultRandom(),
  name: text().notNull(),
  email: text().notNull().unique(),
});

export const courses = pgTable('courses',{
  id: uuid().primaryKey().defaultRandom(),
  title: text().notNull().unique(),
  description: text(),
});

export const enrollments = pgTable('enrollments',{
  id: uuid().primaryKey().defaultRandom(),
  userid: uuid().notNull().references(()=> users.id),
  courseid: uuid().notNull().references(()=> courses.id),
  createdAt: timestamp({withTimezone: true}).notNull().defaultNow(),
}, table =>[uniqueIndex().on(table.userid, table.courseid)]
);