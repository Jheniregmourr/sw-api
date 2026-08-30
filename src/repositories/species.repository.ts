import { prisma } from "../lib/prisma.js"

export class SpeciesRepository{
    async findById(id: number){
        return prisma.species.findUnique({
            where: {
                id,
            },
        });
    }

    async findMany(){
        return prisma.species.findMany();
    }

    async SpeciesByPeople(speciesId: number){
        return prisma.speciesPeople.findMany({
            where: {
                speciesId,
            },
            include: {
                people: true,
            },
        });
    }

    async SpeciesByFilms(speciesId: number){
        return prisma.speciesFilms.findMany({
            where: {
                speciesId,
            },
            include: {
                films: true,
            },
        });
    }
}