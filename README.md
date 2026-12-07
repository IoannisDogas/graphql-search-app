# Chuck Norris jokes search app

A search app that help the user find Chuck Norris jokes. Utilises, **React, TypeScript, Apollo Client and GraphQL**, with an Express and Apollo Server backend that communicates with the Chuck Norris API.

## Functionality

- **Search jokes:** Allows users to search for Chuck Norris jokes by entering a keyword or phrase.
- **Display results:** Shows the jokes returned by the Chuck Norris API in a list.
- **Debounced search:** Waits until the user stops typing for a short period before sending the search request, avoiding unnecessary API calls.
- **Cancel previous requests:** Cancels an ongoing search when the user changes the search term, helping prevent outdated results from being displayed.
- **Loading indicator:** Displays a loading message while the search request is being processed.
- **No results message:** Informs users when no jokes match their search.
- **Error handling:** Displays an error message if something goes wrong while retrieving the jokes.
