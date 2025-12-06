import { test, expect } from 'vitest'
import request from 'supertest'
import { server } from '../app.ts'
import { faker } from '@faker-js/faker'
import { makeCourse } from '../tests/factories/make-course.ts'
import { randomUUID } from 'node:crypto'


test('Get a course searching for the ID',async () => {
  await server.ready()

  const titleID = randomUUID()

  const course = await makeCourse(titleID)

  const response = await request(server.server).get(`/courses?search=${titleID}`)

  // expect(response.status).toEqual(200)
  // expect(response.body).toEqual({
  //   course:{
  //     id: expect.any(String),
  //     title: expect.any(String),
  //     description: null,
  //   }
  // })
  expect(response.status).toEqual(200)
  expect(response.body).toEqual({
    total: 1,
    courses: [{
      id: expect.any(String),
      title: titleID,
      enrollments: 0,
    }]
  })
})