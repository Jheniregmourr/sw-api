 import { StarshipsRepository } from "../repositories/starships.repository.js";

 export class StartshipsService{
    constructor(
        private starshipsRepository: StarshipsRepository
    ) {}

    async getStarship(id: number){
        const starships = await this.starshipsRepository.findById(id);

        if(!starships){
            throw new Error("Starships not found")
        }

        return starships;
    }

    async getStartships(){
        return await this.starshipsRepository.findMany();
    }
 } 