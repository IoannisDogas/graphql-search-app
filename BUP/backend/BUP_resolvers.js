import fetch from "node-fetch";

export const resolvers = {
  Query: {
    searchJokes: async (_, { query }) => {
      try {
        const url = `https://api.chucknorris.io/jokes/search?query=${query}`;
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }
        const data = await response.json();
        return data.result;
      } catch (error) {
        console.error(`searchJokes error`, error.message);
        throw new Error("Failed to fetch jokes");
      }
    },
  },
};

// alternative way ///////////////////////////////////////////////////////////////

// const jokes = async (query) => {
//   try {
//     const url = `https://api.chucknorris.io/jokes/search?query=${query}`;
//     const response = await fetch(url);
//     if (!response.ok) {
//       throw new Error(`response.status: `, response.status);
//     }

//     const data = await response.json();
//     return data.result;
//   } catch (error) {
//     console.error(error.message);
//     throw new Error(`Not fetched`);
//   }
// };

// export const resolvers = {
//   Query: {
// way 1
// searchJokes: (_, args) => {
//       return jokes(args.query);
//     },
// way 2
//     searchJokes: (_, { query }) => {
//       return jokes(query);
//     },
//   },
// };
