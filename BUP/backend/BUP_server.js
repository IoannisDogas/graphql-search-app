import gql from "graphql-tag";
import { ApolloServer } from "apollo-server-express";
import { resolvers } from "./resolvers.js";
import fs from "fs";
import path from "path";
import express from "express";
import cors from "cors";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const typeDefs = gql(
  fs.readFileSync(path.join(__dirname, "schema.graphql"), "utf-8")
);

export const startServer = async () => {
  const app = express();
  app.use(cors());

  const server = new ApolloServer({
    resolvers,
    typeDefs,
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });

  app.listen(4000, () => {
    console.log("🚀 GraphQL server running at http://localhost:4000/graphql");
  });
};

startServer();
