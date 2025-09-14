// frontend/src/App.jsx

// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'

// import { useQuery } from '@apollo/client/react/hooks';

import { useQuery, gql } from '@apollo/client';
// import { useQuery, gql } from '@apollo/client/react/hooks';

// Define your GraphQL query
const GET_BOOKS = gql`
  query GetBooks {
    books {
      title, author
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_BOOKS);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error : { error.message }</p>;

  return (
    <div>
      <h2>My first Apollo app 🚀</h2>
      <ul>
        {data.books.map((book, index) => (
          <li key={index}>
            <b>{book.title}</b> by {book.author}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App;
