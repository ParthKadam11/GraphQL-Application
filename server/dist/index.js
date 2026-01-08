import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import bodyParser from 'body-parser';
import cors from 'cors';
async function StartServer() {
    const app = express();
    const Server = new ApolloServer({
        typeDefs: `
        type Todo{
            id:ID!
            title:String!
            completed:Boolean
        }
        type Query{
            getTodos:[Todo]
        }
        `,
        resolvers: {
            Query: {
                getTodos: () => [
                    { id: "1", title: "Learn GraphQL", completed: false },
                    { id: "2", title: "Build Apollo Server", completed: true }
                ]
            }
        }
    });
    app.use(bodyParser.json());
    app.use(cors());
    await Server.start();
    app.use('/graphql', expressMiddleware(Server));
    app.listen(8000, () => { console.log("Server Started at port 8000"); });
}
StartServer();
//# sourceMappingURL=index.js.map