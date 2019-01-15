import { buildSchema, GraphQLSchema, GraphQLObjectType, GraphQLString, GraphQLNonNull, GraphQLList } from 'graphql'
import testExercises from '../../../database/data/exercises'

const Exercise = new GraphQLObjectType({
    name: 'exercise',
    fields: () => ({
        id: { type: GraphQLString },
        name: { type: GraphQLString }
    })
})

const schema = new GraphQLSchema({
    query: new GraphQLObjectType({
        name: 'RootQueryType',
        fields: {
            exercise: {
                type: Exercise,
                description: 'Returns a single exercise',
                args: {
                    id: {
                        type: new GraphQLNonNull(GraphQLString)
                    }
                },
                resolve: (_, args) => {
                    return testExercises.find(e => e.id == args.id)
                }
            },
            exercises: {
                type: new GraphQLList(Exercise),
                description: 'Returns a list of all exercises',
                resolve: () => {
                    return testExercises
                }
            }
        }
    })
})

export default schema