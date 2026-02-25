import fastify from 'fastify'
import crypto from 'node:crypto' //gera IDs aleatorios é do node n precisa instalar node:dá pra ver todos
import {db} from '../database/client'


// typecript converte o codigo, faz verificação de tipos mas no final converte pra js. O node tem suporte pra ts

const server = fastify({ //logs mais bonitos no terminal, acessar logs da app
    logger: {
        transport: {
            target: 'pino-pretty',
            options: {
                translateTime: 'HH:MM:ss Z',
                ignore: 'pid,hostname',
            },
        },
    }   
})

const courses = [
    { id: '1', title: 'Node.js Course' },
    { id: '2', title: 'Kotlin Course' },
    { id: '3', title: 'Rust Course' }
]

//server.get('/courses', async (request, reply) => { //se so chamar o server vai dar erro 404, tem q chamar e colocar /courses pra retornar isso
//    const result = await db.select(courses) // buscar cursos
//})


//vamos buscar um curso com id especifico / pra identificar o parametro de rota que é o id
//no http mudar id na / pra achar qual que quer
server.get('/courses/:id', (request, reply) => {
    type Params = {
        id: string
    }

    const params = request.params as Params
    const courseId = params.id

    const course = courses.find(course => course.id === courseId)

    if (course) {
        return { course }
    }
    return reply.status(404).send() //dá pra acrescentar mensagem de erro, 
})

server.post('/courses/:id', (request, reply) => { //criar/att cursos e coloca '/curso' que é oq vamos att
    type Body = {
        title: string
    }


    const courseId = crypto.randomUUID()
    const body = request.body as Body
    const courseTitle = body.title

    if (!courseTitle) {
        return reply.status(422).send({ message: 'título obrigatório' }) //422 mensagem de validacao
    }

    courses.push({ id: courseId, title: courseTitle }) //como pega o título desse curso? pelo corpo da requisição 

    return reply.status(201).send({ courseId }) //courseID vai retornar só a ID sem saber de quem é a ID, com {couseID} é o obj que retorna oq seria essa ID
})//SEMPRE retornar obj e dentro ter o array tem como add mais info assim, n retornar só o array

server.listen({ port: 3333 }).then(() => {
    console.log('HTTP Server Running!')
})
//pra rodar -> npm run dev
//alteramos pra n ter q ficar escrevendfo muita coisa

