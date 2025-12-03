import fastify from 'fastify'
import crypto from 'node:crypto'
import { db } from './src/database/client.ts'
import { courses } from './src/database/schema.ts'
import { title } from 'node:process'
import { eq } from 'drizzle-orm'

const server= fastify(
  {logger: {transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
})

// const courses = [
//   {id:'1' , title:'curso de node'},
//   {id:'2' , title:'curso de node'},
//   {id:'3' , title:'curso de node'},
//   {id:'4' , title:'curso de node'},
// ]

server.get('/courses',async(request,reply)=>{
  const results = await db.select({
    course_id: courses.id,
    course_title: courses.title
  }).from(courses);

  reply.send({courses: results})
})
server.get('/courses/:id',async(request,reply)=>{
  type Params ={
    id: string
  } 
  const params = request.params as Params
  
  const courseID = params.id
  const result = await db.select().from(courses).where(eq(courses.id, courseID));

  if (result.length > 0){
    return { course: result[0] }
  }

  return reply.status(404).send()
})
server.post('/courses',async(request,reply)=>{
  type Body ={
    title: string
  } 
  const body= request.body as Body
  const courseTitle = body.title

  if(!courseTitle){
    return reply.status(400).send({error: 'título obrigatório!'})
  }
  const result = await db.insert(courses).values({
    title: courseTitle,
    // description,
  }).returning()
  return reply.status(201).send({courseiD: result[0].id})
})




server.listen({ port: 3000 }).then(() => {
  console.log('Rodando na porta 3000')
})


