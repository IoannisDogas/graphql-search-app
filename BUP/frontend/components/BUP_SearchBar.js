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
