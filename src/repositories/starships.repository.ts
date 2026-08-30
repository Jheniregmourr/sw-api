import { prisma } from "../lib/prisma.js"

export class StarshipsRepository{
    async findById(id: number){
        return prisma.starships.findUnique({
            where: {
                id,
            },
        });
    }

    async findMany(){
        return prisma.starships.findMany();
    }

    async StarshipsByPilots(starshipsId: number){
        return prisma.starshipsPilots.findMany({
            where: {
                starshipsId,
            },
            include: {
                people: true,
            },
        });
    }

    async StarshipsByFilms(starshipsId: number){
        return prisma.starshipsFilms.findMany({
            where: {
                starshipsId,
            },
            include: {
                films: true,
            },
        });
    }
}