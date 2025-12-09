import { faker } from '@faker-js/faker';
import {db} from '../../database/client.ts';
import { users } from '../../database/schema.ts';
import { hash } from 'argon2';
import { randomUUID } from 'node:crypto';


export async function makeUser(name?:string,email?:string) {
  const passwordBeforeHash = randomUUID()

  const result = await db.insert(users).values({
    name: name ?? faker.person.firstName(),
    email: email ?? faker.internet.email(),
    password: await hash(passwordBeforeHash),
  }).returning()


  // console.log(result[0])
  
  return{
    user: result[0],
    passwordBeforeHash,
  } 
}