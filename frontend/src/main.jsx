// frontend/src/main.jsx

import { StrictMode, React } from 'react'
import { createRoot, ReactDOM } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { ApolloClient, InMemoryCache, ApolloProvider } from '@apollo/client';

// Create a new Apollo Client instance
const client = new ApolloClient({
  uri: 'http://localhost:4000', // Connect to your GraphQL server
  cache: new InMemoryCache(),
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <App />
    </ApolloProvider>
  </StrictMode>,
);
