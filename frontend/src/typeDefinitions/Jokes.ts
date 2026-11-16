export interface Joke {
  id: string;
  value: string;
}

export interface ResultsProps {
  queryResults: Joke[];
  loading: boolean;
}

export interface SearchBarProps {
  handleQueryTerm: (jokes: Joke[], loading: boolean) => void;
}

export interface SearchJokesData {
  searchJokes: Joke[];
}

export interface SearchJokesVariables {
  query: string;
}


