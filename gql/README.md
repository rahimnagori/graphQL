# GraphQL

GraphQL -> Query parser -> Schema -> Resolver Function --> External Database -> Response to client.

Schema -> Declaration of Query

## GraphQL & REST:

- Dedicated query language
- Both are stateless.
- HTTP based.
- GraphQL queries cannot be tested using POSTMAN.
- GraphQL has single endpoint. REST has variety of.
- GraphQL only uses POST method to implement everything (GET, POST, PUT, DELETE).

## Problem with REST:

- Over / under fetching.
- Need a new endpoint for a new requirement.
- Server decides what to send.
- Ordering a combo meal.

## GraphQL:

- Client decides what to receive.
- Client gets exactly what it needs?
- Ordering 'a la carte'.
- GraphQL is an implementation of 'NEO4J'.

## Others

- NEO4J: A graphical database. GraphQL is based on this database.

## GraphQL with Node

- npm i @apollo/server graphql-tag
- We need two things: Schema & Resolver.
- Resolver: Actual implement of query and mutation.

- Performace Graph vs REST for same data?
- Can we not create a similar function in Node where we can pass and extract the column values.
