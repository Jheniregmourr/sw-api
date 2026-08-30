import { SpeciesRepository } from "../repositories/species.repository.js";

export class SpeciesService {
    constructor(
        private scpeciesRepository: SpeciesRepository
    ) {}

    async getSpecie(id: number) {
        const species = await this.scpeciesRepository.findById(id);

        if(!species){
            throw new Error("Scpecies not found");
        }

        return species;
    }

    async getSpecies(){
        return await this.scpeciesRepository.findMany();
    }
} 