 import type { FastifyRequest, FastifyReply } from "fastify";
 import { SpeciesService } from "../services/species.service.js";

 export class SpeciesController{
    constructor (
        private speciesService: SpeciesService
    ) {}

    async getSpecie(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const species = await this.speciesService.getSpecie(Number(id));

        return res.status(200).send(species)
    }

    async getSpecies(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const species = await this.speciesService.getSpecies();

        return res.status(200).send(species)
    }
}