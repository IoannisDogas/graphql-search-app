# Setup process

1. mkdir graphql-search-app
2. cd graphql-search-app
3. mkdir backend frontend

## frontend

1. cd graphql-search-app
2. npx create-react-app frontend
3. cd frontend
4. npm install @apollo/client@3 graphql
5. npm install -D @types/react @types/react-dom
6. npx tsc --init

## backend

1. cd backend
2. npm init -y
3. npm install apollo-server-express express graphql cors body-parser node-fetch graphql-tag
   add server.js file with graphql backend code
4. in package.json:

```
"type": "module",
  "scripts": {
    "start": "node server.js"
  },

```

## Select correct directory for published branch

From graphql-search-app root:

1. Remove-Item -Recurse -Force frontend\.git
2. git init
3. Create a .gitignore

```
# Node
node_modules/
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# Env
.env

# Build
frontend/build/
backend/dist/
```

Add all commits

1. git add .
2. git commit -m "Initial commit: GraphQL search app (frontend + backend)"

# Todo

🔹 Debounce on the GraphQL query

🔹 onError handling for aborted queries

🔹 NetworkStatus UI

🔹 Apollo cache optimization

🔹 Pagination via fetchMore

🔹 Search history

🔹 Keyboard navigation
