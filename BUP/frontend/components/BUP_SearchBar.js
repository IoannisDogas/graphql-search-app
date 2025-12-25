import { gql, useLazyQuery } from "@apollo/client";
import { useState, useRef, useEffect } from "react";

const SEARCH_JOKES = gql`
  query SearchJokes($query: String!) {
    searchJokes(query: $query) {
      id
      value
    }
  }
`;

const SearchBar = ({ handleQueryTerm }) => {
  const [query, setQuery] = useState("");
  const debounceRef = useRef(null);
  const abortControllerRef = useRef(null);

  const [searchJokes, { data, loading }] = useLazyQuery(SEARCH_JOKES, {
    fetchPolicy: "no-cache",
  });

  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    // calls the AbortController.abort() method on the previous request’s controller.

    // 1 Cancel previous request (if exists)
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    if (!query.trim()) {
      handleQueryTerm([], false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      // We need useRef because:
      // It stores the current AbortController across renders
      // We must reference the same cancellation controller between effect runs
      // useRef does not trigger a re-render

      // 2 Create a NEW controller for NEW request
      const controller = new AbortController();
      abortControllerRef.current = controller;
      searchJokes({
        variables: { query },
        context: {
          // 3 Now call fetch with this NEW controller.signal
          fetchOptions: {
            signal: controller.signal,
          },
        },
      });
    }, 600);

    return () => {
      clearTimeout(debounceRef.current);
    };
  }, [handleQueryTerm, query, searchJokes]);

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
  };

  /*
  Why "|| []" in "handleQueryTerm(data?.searchJokes || [], loading);" instead of "queryResults?.map((queryResult)" in Results.js ? without one of them the error is:
  "Can't access property "map", queryResults is undefined"
  
 "|| []" guarantees a stable data shape:
    1 queryResults is always an array
    2 .map() is always safe
    3. Your child component doesn’t need to defend itself
      This is not accidental — it’s a design choice.

"queryResults?.map((queryResult)"

1 It pushes responsibility to the UI
2 Now every component must “guess” whether data exists.
3 It hides data bugs
4 If the backend returns the wrong shape, you won’t notice.
5 It spreads defensive code everywhere
6 You’ll end up with ?. in many components.
  
  */

  useEffect(() => {
    handleQueryTerm(data?.searchJokes || [], loading);
  }, [data, loading, handleQueryTerm]);

  return (
    <div>
      <input
        type="text"
        value={query}
        onChange={handleQueryChange}
        placeholder="Search jokes…"
      />
    </div>
  );
};

export default SearchBar;
