const { ApolloServer } = require("@apollo/server");
const PORT = 5000;

// const typeDefs = require("./src/schema/greeting.schema");
// const resolvers = require("./src/resolver/greeting.resolver");
const typeDefs = require("./src/schema/book.schema");
const resolvers = require("./src/resolver/book.resolver");

const { startStandaloneServer } = require("@apollo/server/standalone");

const server = new ApolloServer({ typeDefs, resolvers });

(async () => {
  try {
    await startStandaloneServer(server, { listen: { port: PORT } });
    console.log(`Server is running on http://localhost:${PORT}`);
  } catch (error) {
    console.error("Error starting server:", error.message);
  }
})();
