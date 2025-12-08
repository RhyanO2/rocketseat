import { faker } from '@faker-js/faker';
import {db} from '../../database/client.ts';
import { courses } from '../../database/schema.ts';
import { eq } from 'drizzle-orm';


export async function getCourse(id:string) {
  const result = await db.select().from(courses).where(eq(courses.id , id))

  return result[0].id
}