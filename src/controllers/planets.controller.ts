 import type { FastifyRequest, FastifyReply } from "fastify";
 import { PlanetsService } from "../services/planets.service.js";

 export class PlanetsController{
    constructor (
        private planetsService: PlanetsService
    ) {}

    async getPlanet(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const planets = await this.planetsService.getPlanet(Number(id));

        return res.status(200).send(planets)
    }

    async getPlanets(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const planets = await this.planetsService.getPlanets();

        return res.status(200).send(planets)
    }
}