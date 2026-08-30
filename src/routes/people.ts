import type { FastifyInstance } from "fastify";
import { PeopleRepository } from "../repositories/people.repository.js";
import { PeopleController } from "../controllers/people.controller.js";
import { PeopleService} from "../services/people.service.js";

export async function peopleRoutes(fastify: FastifyInstance) {
    const peopleRepository = new PeopleRepository();
    const peopleService = new PeopleService(peopleRepository);
    const peopleController = new PeopleController(peopleService);

    fastify.get("/peoples", (request, reply) => 
        peopleController.getPeoples(request, reply)
    );

    fastify.get("/hello", (request, reply) => 
    {
        return{
            hello: "hello world"
        }
    }
    );
}