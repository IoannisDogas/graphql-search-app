
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
} from "@apollo/client";
import Results from "./components/Results";
import SearchBar from "./components/SearchBar";
import { useCallback, useState } from "react";
import {Joke} from './typeDefinitions/Jokes';


const client = new ApolloClient({
  uri: `http://localhost:4000/graphql`,
  cache: new InMemoryCache(),
});

const App = () => {
  const [queryResults, setQueryResults] = useState<Joke[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  const handleQueryTerm = useCallback(
    (data: Joke[], loading: boolean): void => {
      setLoading(loading);
      setQueryResults(data);
    },
    []
  );

  return (
    <ApolloProvider client={client}>
      <div style={{ margin: "1rem" }}>
        <h1>Chuck Norris jokes</h1>
        <SearchBar handleQueryTerm={handleQueryTerm} />
        <Results queryResults={queryResults} loading={loading} />
      </div>
    </ApolloProvider>
  );
};

export default App;
