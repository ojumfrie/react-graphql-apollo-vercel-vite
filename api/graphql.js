// react-graphql-app/api/graphql.js

import { ApolloServer } from '@apollo/server';
import { startServerAndCreateVercelHandler } from '@as-integrations/vercel';

// Your schema and resolverszzzzzzzzzzzz
const books = [...];
const typeDefs = `...`;
const resolvers = { ... };

const server = new ApolloServer({ typeDefs, resolvers });

export default startServerAndCreateVercelHandler(server);
