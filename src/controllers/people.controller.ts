import type { FastifyRequest, FastifyReply } from "fastify";
import { PeopleService } from "../services/people.service.js";

export class PeopleController {
    constructor(
        private peopleService: PeopleService
    ) {}

    async getPeople(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id: string}; //Controller pega o id da url
        //Desestruturacao de objeto. req.params é a mesma coisa que req.params.id. O "as {id: String}" é como dizer que o req.params possui uma propriedade id que é uma string.

        const people = await this.peopleService.getPeople(Number(id)); //"Service, preciso dessa pessoa"
        //Number id trandforma a string id em um number (recebe "10" vira -> 10 -> envia para o Service)

        return res.status(200).send(people); //Retorna o resultado
    }

    async getPeoples(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const peoples = await this.peopleService.getPeoples();

        return res.status(200).send(peoples)
    }

    //getPeopleBySpecies
    //getPeopleByStarships
    //getPeopleByVehicles

    async getPeopleSpecies(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id: String};

        const PeopleSpecies = await this.peopleService.getPeopleBySpecies(Number(id))

        return res.status(200).send(PeopleSpecies)
    }

    async getPeopleBStarships(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id: String};

        const PeopleStarships = await this.peopleService.getPeopleByStarships(Number(id))

        return res.status(200).send(PeopleStarships)
    }

    async getPeopleByVehicles(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id: String};

        const PeopleVehicles = await this.peopleService.getPeopleByVehicles(Number(id))

        return res.status(200).send(PeopleVehicles)
    }
}