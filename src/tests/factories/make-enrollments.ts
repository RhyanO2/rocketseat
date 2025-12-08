import {db} from '../../database/client.ts';
import { courses, enrollments, users } from '../../database/schema.ts';
// import {type SQL} from 'drizzle-orm'


export async function makeEnrollment(user_id:string,course_id:string) {

  const result = await db.insert(enrollments).values({
    userid: user_id,
    courseid: course_id,
  }).returning()

  
  return result[0]
}