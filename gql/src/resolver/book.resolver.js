const books = require("../data/bookdata.js");

const resolvers = {
  Query: {
    books: () => books,
    bookByTitle: (_, { title }) => books.find((book) => book.title === title),
  },
  Mutation: {
    addBook: (_, { title, author, publisher, year }) => {
      const newBook = { title, author, publisher, year };
      books.push(newBook);
      return newBook;
    },
  },
};

module.exports = resolvers;
