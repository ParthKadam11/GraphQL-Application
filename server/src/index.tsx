import express from 'express';
import {ApolloServer} from '@apollo/server'
import { expressMiddleware } from '@as-integrations/express5'
import bodyParser from 'body-parser';
import cors from 'cors'
import axios from 'axios';

async function StartServer() {
    const app = express()
    const Server = new ApolloServer({
        typeDefs:`
        type Users{
            id:ID!
            name:String!
            username:String!
            email:String!
            phone:String!
        }
        type Todo{
            id:ID!
            title:String!
            completed:Boolean
            user:Users!
            userId:ID!
        }
        type Query{
            getTodos:[Todo]
            getAllUser:[Users]
            getUser(id:ID!):Users
        }
        `,
        resolvers: {
            Todo:{
                user:async(todo)=>{
                    try {
                        const response = await axios.get(`https://jsonplaceholder.typicode.com/users/${todo.userId}`);
                        return response.data;
                    } catch (error) {
                        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
                        console.error(`Error fetching user ${todo.userId}:`, errorMessage);
                        throw new Error(`User with id ${todo.userId} not found`);
                    }
                }
            },
            Query: {
                getTodos: async ()=>(await axios.get("https://jsonplaceholder.typicode.com/todos")).data,
                getAllUser: async ()=>(await axios.get("https://jsonplaceholder.typicode.com/users")).data,
                getUser: async (parent,{id})=>(await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)).data
            }
        }
    })

    app.use(bodyParser.json())
    app.use(cors())

    await Server.start()

    app.use('/graphql',expressMiddleware(Server))
    app.listen(8000,()=>{console.log("Server Started at port 8000")})

}
StartServer()
