 import type { FastifyRequest, FastifyReply } from "fastify";
 import {  VehiclesService } from "../services/vehicles.service.js";

 export class VehiclesController{
    constructor (
        private vehiclesService: VehiclesService
    ) {}

    async getVehicle(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const vehicles = await this.vehiclesService.getVehicle(Number(id));

        return res.status(200).send(vehicles)
    }

    async getVehicles(
        req: FastifyRequest,
        res: FastifyReply
    ) {
        const {id} = req.params as {id:String}

        const vehicles = await this.vehiclesService.getVehicles();

        return res.status(200).send(vehicles)
    }
}