import { prisma } from "../lib/prisma.js"

export class VehiclesRepository{
    async findById(id: number){
        return prisma.vehicles.findUnique({
            where: {
                id,
            }
        });
    }

    async findMany(){
        return prisma.vehicles.findMany();
    }

    async VehiclesByPilots(vehiclesId: number){
        return prisma.vehiclesPilots.findMany({
            where: {
                vehiclesId,
            },
            include: {
                people: true,
            },
        });
    }

    async VehiclesByFilms(vehiclesId: number){
        return prisma.vehiclesFilms.findMany({
            where: {
                vehiclesId,
            },
            include: {
                films: true,
            },
        });
    }
}