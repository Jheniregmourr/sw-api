import { prisma } from "../lib/prisma.js"

export class PlanetsRepository{
    async findById(id: number){
        return prisma.planets.findUnique({
            where: {
                id,
            },
        });
    }

    async findMany(){
        return prisma.planets.findMany();
    }

    async PlanetsByResident(planetsId: number){
        return prisma.plantsResidents.findMany({
            where: {
                planetsId,
            },
            include: {
                people: true,
            },
        });
    }

    async PlanetsByFilms(planetsId: number){
        return prisma.planetsFilms.findMany({
            where: {
                planetsId,
            },
            include: {
                films: true,
            },
        });
    }
}