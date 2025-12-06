import { test, expect } from 'vitest'
import request from 'supertest'
import { server } from '../app.ts'
import { faker } from '@faker-js/faker'


test('Creates a course when title is passed on body request',async () => {
  await server.ready()

  const response = await request(server.server).post('/courses')
  .set('content-type', 'application/json')
  .send({
    title: faker.lorem.words(4)
  })

  expect(response.status).toEqual(201)
  expect(response.body).toEqual({
    courseId: expect.any(String),
  })
})