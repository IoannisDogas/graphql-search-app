import './App.css';
import {
  ApolloClient,
  InMemoryCache,
  ApolloProvider,
} from "@apollo/client";
import Results from "./components/Results/Results";
import SearchBar from "./components/SearchBar/SearchBar";
import { useCallback, useState } from "react";
import {Joke} from './typeDefinitions/Jokes';


const client = new ApolloClient({
  uri: `http://localhost:4000/graphql`,
  cache: new InMemoryCache(),
});

const App = () => {
  const [queryResults, setQueryResults] = useState<Joke[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>("");

const handleQueryTerm = useCallback(
  (data: Joke[], loading: boolean, query: string): void => {
    setLoading(loading);
    setQueryResults(data);
    setSearchTerm(query);
  },
  []
);

  return (
    <ApolloProvider client={client}>
      <div className="app-container" >
        <h1 className="heading">Chuck Norris jokes</h1>
        <SearchBar handleQueryTerm={handleQueryTerm} />
        <Results queryResults={queryResults} loading={loading}  searchTerm={searchTerm}/>
      </div>
    </ApolloProvider>
  );
};

export default App;
