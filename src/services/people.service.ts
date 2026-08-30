import { PeopleRepository } from "../repositories/people.repository.js";

export class PeopleService {
    constructor(
        private peopleRepository: PeopleRepository
    ) {}

    async getPeople(id: number) {
        const people = await this.peopleRepository.findById(id);

        if (!people){
            throw new Error("People not found");
        }

        return people;
    }

    async getPeoples(){
        const people = await this.peopleRepository.findByMany();

        return people;
    }

    async getPeopleBySpecies(id: number){
        const people = await this.peopleRepository.findById(id)

        if (!people){
            throw new Error("People not found");
        }
        
        return this.peopleRepository.PeopleBySpecies(id)
    }

    async getPeopleByStarships(id: number){
        const people = await this.peopleRepository.findById(id)

        if (!people){
            throw new Error("People not found");
        }

        const starships = await this.peopleRepository.PeopleByStarships(id)
        
        return {
            ...people,
            starships,
        }
    }

    async getPeopleByVehicles(id: number){
        const people = await this.peopleRepository.findById(id)

        if (!people){
            throw new Error("People not found");
        }

        const vehicles = await this.peopleRepository.PeopleByVehicles(id)
        
        return {
            ...people,
            vehicles,
        }
    }

    
}