import express from 'express'
import GraphQLHTTP from 'express-graphql'
import schema from './graphql/schema'
import root from './graphql/root'

let app = express()

app.get('/', (req, res) => res.send('this is your server'))


app.use('/graphql', GraphQLHTTP({
    schema,
    graphiql: true
}))

const port = 7000
app.listen(port)
console.log(`server listening on port ${port}...`)
