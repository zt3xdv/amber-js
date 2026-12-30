import { startServer } from "./server";

const server = startServer();

console.log(`Server running at ${server.url}`);