import { VehiclesRepository } from "../repositories/vehicles.repository.js";

export class VehiclesService{
    constructor (
        private vehiclesRepository: VehiclesRepository
    ) {}

    async getVehicle(id: number) {
        const vehicles = await this.vehiclesRepository.findById(id);

        if(!vehicles){
            throw new Error("Vehicles not found")
        }

        return vehicles;
    }

    async getVehicles(){
        return await this.vehiclesRepository.findMany();
    }
} 