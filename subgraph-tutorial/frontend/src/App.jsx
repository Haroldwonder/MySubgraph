 import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
  gql,
  useQuery
} from "@apollo/client";

const GET_DATA = gql`
  {
    _meta {
      block {
        number
      }
    }
  }
`;

function App() {
  const { loading, error, data } = useQuery(GET_DATA);

  console.log("Loading:", loading);
  console.log("Error:", error);
  console.log("Data:", data);

if (loading) return <p>Loading...</p>;
if (error) return <p>Error: {error.message}</p>;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#242424] text-white p-6">
      <h1 className="text-4xl font-bold mb-4">Subgraph Connected ✅</h1>
      <p className="text-lg mb-2">Latest block number from subgraph:</p>
      <pre className="bg-gray-900 p-4 rounded-lg shadow-md text-green-400">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default App;
