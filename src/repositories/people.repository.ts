import { prisma } from '../lib/prisma.js';

export class PeopleRepository{
    async findById(id: number){
        return prisma.people.findUnique({
            where: {
                id,
            },
        });
    }
    async findByMany(){
        return prisma.people.findMany();
    }

    async PeopleBySpecies(peopleId: number){
        return prisma.peopleSpecies.findMany({
            where: {
                peopleId,
            },
            include: {
                species: true,
            }
        });
    }

    async PeopleByStarships(peopleId: number) {
        return prisma.peopleStarships.findMany({
            where: {
                peopleId,
            },
            include: {
                starships: true
            }
        });
    }

    async PeopleByPlanet(peopleId: number){
        return prisma.peopleFilm.findMany({
            where: {
                peopleId,
            },
            include: {
                film: true,
            }
        });
    }

    async PeopleByVehicles(peopleId: number) {
        return prisma.peopleVehicles.findMany({
            where: {
                peopleId,
            },
            include: {
                vehicles: true
            }
        });
    }
}
