import { FastifyRequest, FastifyReply } from "fastify";
import { PlanetsService } from "../services/planets.service.js";

export class PlanetsController {
    constructor(
        private planetsService: PlanetsService
    ) {}

    async getPlanet(
        request: FastifyRequest,
        reply: FastifyReply
    ) {
        const { id } = request.params as { id: string };

        const planet = await this.planetsService.getPlanet(Number(id));

        return reply.status(200).send(planet);
    }
}