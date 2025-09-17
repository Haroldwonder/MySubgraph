import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';

const subgraphUri = "https://api.studio.thegraph.com/query/120579/subgraph-tutorial/test-sept16";

const client = new ApolloClient({
  link: new HttpLink({ uri: subgraphUri }),
  cache: new InMemoryCache(),
});

export default client;
