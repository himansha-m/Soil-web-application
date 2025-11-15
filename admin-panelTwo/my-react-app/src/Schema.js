export const typeDefs = `#graphql
type User{
    id: ID!
    firstname: String!
    lastname: String!
    emailAddress: String!
    joinDate: String!
    isBlocked: Boolean!
}
type Query{
    users: [User]
}
`