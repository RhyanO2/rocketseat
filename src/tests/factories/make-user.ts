import { faker } from '@faker-js/faker';
import {db} from '../../database/client.ts';
import { users } from '../../database/schema.ts';


export async function makeUser(name?:string,email?:string) {
  const result = await db.insert(users).values({
    name: name ?? faker.person.firstName(),
    email: email ?? faker.internet.email(),
  }).returning()

  // console.log(result[0])
  return result[0]
}