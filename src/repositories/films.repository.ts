import { prisma } from "../lib/prisma.js"

export class FilmsRepository{
    async findById(id: number){
        return prisma.films.findUnique({
            where: {
                id,
            },
        });
    }

    async findByMany(){
        return prisma.films.findMany();
    }

    async FilmByCharacters(filmId: number){
        return prisma.filmCharacters.findMany({
            where: {
                filmId,
            },
            include: {
                people: true,
            }
        });
    }

    async FilmBySpecies(filmId: number){
        return prisma.filmSpecies.findMany({
            where: {
                filmId,
            },
            include: {
                species: true,
            }
        });
    }

    async FilmByStarships(filmId: number) {
        return prisma.filmStarships.findMany({
            where: {
                filmId,
            },
            include: {
                starships: true
            }
        });
    }

    async FilmByPlanet(filmId: number){
        return prisma.filmPlanet.findMany({
            where: {
                filmId,
            },
            include: {
                planet: true,
            }
        });
    }

    async FilmByVehicles(filmId: number) {
        return prisma.filmVehicles.findMany({
            where: {
                filmId,
            },
            include: {
                vehicles: true
            }
        });
    }
}