import { test, expect } from 'vitest'
import request from 'supertest'
import { server } from '../app.ts'
import { faker } from '@faker-js/faker'
import { makeCourse } from '../tests/factories/make-course.ts'
import { makeAuthenticatedUser } from '../tests/factories/make-user.ts'


test('Get a course searching for the ID',async () => {
  await server.ready()

  const { token } = await makeAuthenticatedUser('student')

  const course = await makeCourse()

  const response = await request(server.server)
  .get(`/courses/${course.id}`)
  .set('Authorization',token)
  

  expect(response.status).toEqual(200)
  expect(response.body).toEqual({
    course:{
      id: expect.any(String),
      title: expect.any(String),
      description: null,
    }
  })
})
// test('Get a course searching for the ID',async () => {
//   await server.ready()

//   const course = await makeCourse()

//   const response = await request(server.server).get(`/courses/${course.id}`)
//   .set('content-type', 'application/json')
//   .send({
//     title: faker.lorem.words(4)
//   })

//   expect(response.status).toEqual(200)
//   expect(response.body).toEqual({
//     course:{
//       id: expect.any(String),
//       title: expect.any(String),
//       description: null,
//     }
//   })
// })

test('Get a course searching for the ID',async () => {
  await server.ready()

  const { token } = await makeAuthenticatedUser('student')

  const title = faker.lorem.words(4)

  const response = await request(server.server).get(`/courses/462fab9d-21c7-4dc0-b1c6-6a4883244ceb`)
  .set('Authorization',token)
  .send({
    title: title
  })

  expect(response.status).toEqual(404)
})