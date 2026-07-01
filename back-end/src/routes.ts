import {
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
  FastifyPluginOptions,
} from "fastify";
import { CreateCustomerController } from "./controllers/CreateCustomerControler";
import { ListCustomerControler } from "./controllers/ListCustomerControler";
import { DeleteCustomerControler } from "./controllers/DeleteCustomerControler";

export async function routes(
  app: FastifyInstance,
  options: FastifyPluginOptions,
) {
  app.get("/", async (request: FastifyRequest, reply: FastifyReply) => {
    return { message: "Welcome to the Customer API" };
  });

  app.get("/teste", async (request: FastifyRequest, reply: FastifyReply) => {
    return { ok: true };
  });

  app.post(
    "/customer",
    async (request: FastifyRequest, reply: FastifyReply) => {
      return new CreateCustomerController().handle(request, reply);
    },
  );

  app.get(
    "/customers",
    async (request: FastifyRequest, reply: FastifyReply) => {
      return new ListCustomerControler().handle(request, reply);
    },
  );
  app.delete(
    "/customer",
    async (request: FastifyRequest, reply: FastifyReply) => {
      return new DeleteCustomerControler().handle(request, reply);
    },
  );
}
