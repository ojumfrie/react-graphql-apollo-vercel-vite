// backend/index.js
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from '@apollo/server/standalone';

// Data set
const books = [
    {
        title: 'The Awakening',
        author: 'Kate Chopin',
    },
    {
        title: 'City of Glass',
        author: 'Paul Auster',
    }
];

// Define the GraphQL schema
const typeDefs = `#graphql
    type Book {
        title: String
        author: String
    }

    type Query {
        books: [Book]
    }
`;

// Define resolvers for your schema
const resolvers = {
    Query: {
        books: () => books,
    }
};

// Create the Apollo Server instance
const server = new ApolloServer({
    typeDefs,
    resolvers
});

// Start the server
const { url } = await startStandaloneServer(server, {
    listen: { port: 4000 },
});

console.log(`Server ready at: ${url}`);