import {server} from './app.ts'



server.listen({ port: 3000 }).then(() => {
  console.log('Rodando na porta 3000')
})


