import type { FastifyRequest, FastifyReply } from "fastify";
import { FilmsService } from "../services/films.service.js";

export class FilmsController { 
    constructor (
        private filmsService: FilmsService
    ) {}

    async getFilm(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id: String};

        const films = await this.filmsService.getFilm(Number(id));

        return res.status(200).send(films);
    }

    async getFilms(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const films = await this.filmsService.getFilms;

        return res.status(200).send(films);
    }
}