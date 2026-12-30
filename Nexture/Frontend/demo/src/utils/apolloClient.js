import { ApolloClient, InMemoryCache } from "@apollo/client";

const client = new ApolloClient({
  uri: `${process.env.REACT_APP_API_URL || 'http://localhost:6600'}/graphql`, // corrected
  cache: new InMemoryCache(),
});

export default client;
