 import type { FastifyRequest, FastifyReply } from "fastify";
 import { StartshipsService } from "../services/starships.service.js";

 export class StarshipsController{
    constructor (
        private starshipsService: StartshipsService
    ) {}

    async getStarship(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const starships = await this.starshipsService.getStarship(Number(id));

        return res.status(200).send(starships)
    }

    async getStarships(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const starships = await this.starshipsService.getStartships();

        return res.status(200).send(starships)
    }
}