const gql = require("graphql-tag");

const typeDefs = gql`
  type Query {
    greeting: String!
    greetPerson(name: String!): String!
    greetPersonAnotherWay(name: String!): String!
    sumOfTwoNumbers(num1: Int!, num2: Int!): Int!
  }
`;

// greeting is the name of the query and String! means it will return a non-nullable string

module.exports = typeDefs;
