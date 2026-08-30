import { PlanetsRepository } from "../repositories/planets.repository.js";

export class PlanetsService{
    constructor(
        private planetsRepository: PlanetsRepository
    ){}

    async getPlanet(id: number){
        const planets = await this.planetsRepository.findById(id);

        if(!planets){
            throw new Error("Planets not found");
        }

        return planets;
    }

    async getPlanets(){
        return await this.planetsRepository.findMany();
    }
} 