import { FilmsRepository } from "../repositories/films.repository.js";

export class FilmsService {
    constructor (
        private filmsRepository: FilmsRepository
    ) {}

    async getFilm(id: number){
        const films = await this.filmsRepository.findById(id);

        if(!films){
            throw new Error("Films not found")
        }
    }

    async getFilms(){
        return await this.filmsRepository.findByMany();
    }
}