const gql = require("graphql-tag");

const typeDefs = gql`
  type Book {
    title: String!
    author: String!
    publisher: String!
    year: Int!
  }
  type Query {
    books: [Book!]!
    bookByTitle(title: String!): Book
  }
  type Mutation {
    addBook(
      title: String!
      author: String!
      publisher: String!
      year: Int!
    ): Book!
  }
`;

module.exports = typeDefs;
