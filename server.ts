import fastify from 'fastify'
import {fastifySwagger} from '@fastify/swagger'
import scalarAPIReference from '@scalar/fastify-api-reference'
import {validatorCompiler,serializerCompiler,type ZodTypeProvider, jsonSchemaTransform} from 'fastify-type-provider-zod'
import { createCourseRoute } from './src/routes/createCourse.ts'
import { getCourseByIDRoute } from './src/routes/getCoursesById.ts'
import { getCoursesRoutes } from './src/routes/getCourses.ts'

const server= fastify(
  {logger: {transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
}).withTypeProvider<ZodTypeProvider>()

if(process.env.NODE_ENV === 'development'){server.register(fastifySwagger,{
  openapi:{
    info: {
      title: 'Desafio nodejs',
      version: '1.0.0',
    }
  },
  transform: jsonSchemaTransform,
});

server.register(scalarAPIReference,{
  routePrefix:'/docs',
//   configuration:{
//     theme: 'deepSpace'
// }
})}



server.setSerializerCompiler(serializerCompiler)
server.setValidatorCompiler(validatorCompiler)

server.register(createCourseRoute)
server.register(getCourseByIDRoute)
server.register(getCoursesRoutes)
// const courses = [
//   {id:'1' , title:'curso de node'},
//   {id:'2' , title:'curso de node'},
//   {id:'3' , title:'curso de node'},
//   {id:'4' , title:'curso de node'},
// ]

// server.get('/courses',async(request,reply)=>{
//   const results = await db.select({
//     course_id: courses.id,
//     course_title: courses.title
//   }).from(courses);

//   reply.send({courses: results})
// })
// server.get('/courses/:id',{
//   schema: {
//     params: z.object({
//       id: z.uuid(),
//     })
//   },
// },async(request,reply)=>{
 
//   const courseID = request.params.id

//   const result = await db.select().from(courses).where(eq(courses.id, courseID));

//   if (result.length > 0){
//     return { course: result[0] }
//   }

//   return reply.status(404).send()
// })
// server.post('/courses',{
//   schema:{
//     body: z.object({
//       title: z.string().min(5,'Título precisa ter no mínimo 5 caractéres')
//     }),
//   }, 
// },async(request,reply)=>{

//   const courseTitle = request.body.title
 

//   if(!courseTitle){
//     return reply.status(400).send({error: 'título obrigatório!'})
//   }
//   const result = await db.insert(courses).values({
//     title: courseTitle,
//     // description,
//   }).returning()
//   return reply.status(201).send({courseiD: result[0].id})
// })




server.listen({ port: 3000 }).then(() => {
  console.log('Rodando na porta 3000')
})


