import { ApolloServer } from 'apollo-server'
import { typeDefs, resolvers } from './graphql/schema'

const server = new ApolloServer({ typeDefs, resolvers })

const port = 7000
server.listen({ port }).then(({ url }) => {
    console.log(`server listening at ${url}`)
})
