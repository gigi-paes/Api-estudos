import { pgTable, uuid, text } from 'drizzle-orm/pg-core'


//id unico unniversal, quase todas as tecnologias tem suport
export const users = pgTable('users', {//criando tabela e da nome a ela 
    id: uuid().primaryKey().defaultRandom(), //Random -> id gerado automaticamente
    name: text().notNull(),
    email: text().notNull().unique()
})

export const courses = pgTable('courses',{
    id: uuid().primaryKey().defaultRandom(),
    title: text().notNull().unique(),
    description: text()
})