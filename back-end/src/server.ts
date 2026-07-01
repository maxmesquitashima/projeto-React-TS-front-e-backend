import fastify from "fastify";
import { routes } from "./routes";
import cors from "@fastify/cors";

const app = fastify({ logger: true });

app.setErrorHandler((error, request, reply) => {
  if (error instanceof Error) {
    reply.code(400).send({ message: error.message });
  } else {
    reply.code(400).send({ message: "Unknown error" });
  }
});

const start = async () => {
 
  await app.register(cors, {
    origin: "*", 
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"], 
  });

  await app.register(routes);
  
  try {
    await app.listen({ port: 3333 });
  } catch (err) {
    process.exit(1);
  }
};

start();
