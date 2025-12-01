import fastify from 'fastify'
import crypto from 'node:crypto'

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

const courses = [
  {id:'1' , title:'curso de node'},
  {id:'2' , title:'curso de node'},
  {id:'3' , title:'curso de node'},
  {id:'4' , title:'curso de node'},
]

server.get('/courses',()=>{
  return {courses}
})
server.get('/courses/:id',(request,reply)=>{
  type Params ={
    id: string
  } 
  const params = request.params as Params
  
  const courseID = params.id
  const course = courses.find(course=> course.id === courseID);

  if (course){
    return { course }
  }

  return reply.status(404).send()
})
server.post('/courses',(request,reply)=>{
  type Body ={
    title: string
  } 
  const courseiD =crypto.randomUUID()
  const body= request.body as Body
  const courseTitle = body.title

  if(!courseTitle){
    return reply.status(400).send({error: 'título obrigatório!'})
  }
  courses.push({ id:courseiD, title:courseTitle})
  return reply.status(201).send({courseiD})
})

server.listen({ port: 3000 }).then(() => {
  console.log('Rodando na porta 3000')
})
