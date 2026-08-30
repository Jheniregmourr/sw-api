import fastify from "fastify"; //O fastify é o responsavel por criar o meu server http
import cors from "@fastify/cors"; //Cross-Origin Resource Sharing.
import dotenv from "dotenv";
import { peopleRoutes } from "./routes/people.js";

dotenv.config();

console.log(process.env.PORT);

const app = fastify({
    logger: true, //"Ative o sistema de logs"
});

async function start() { //configura o cors, registra as rotas e inicia o server.

    //CORS  
    await app.register(cors, { //(app.register(cors) = adc o plugin CORS a minha aplicacao)
        origin: true, 
        //Permite requisicoes de diferentes origens, mas em prod é ideal permitir só a propria aplicacao (por exemplo, o front da aplicacao, ai adc a URL no ligar do true.)
    });

    //ROTAS
    await app.register(peopleRoutes);

    try {
        await app.listen({
            port: 3000, //Como as variaveis de ambiente sao string, pra mim usar a port aqui precisa converter para number, ou seja: Number(process.env.PORT);
            // host: "0.0.0.0"
        });

        console.log("API RODANDO!!!!!")

    } catch (error) {
        app.log.error(error);
        console.log("Erro na APIIIIIII====", error);
        process.exit(1);
    }
    
}

start();