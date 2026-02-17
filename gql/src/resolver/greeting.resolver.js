const resolvers = {
  Query: {
    greeting: () => "Hello, World! from apollo server",
    greetPerson: (_, { name }) => `Hello, ${name}!`,
    greetPersonAnotherWay: (_, args) => {
      console.log(args); // This will log the arguments passed to the resolver
      const { name } = args;
      return `Hi, ${name}! Welcome to GraphQL Learning with Apollo Server!`;
    },
    sumOfTwoNumbers: (_, { num1, num2 }) => num1 + num2,
  },
};

module.exports = resolvers;
