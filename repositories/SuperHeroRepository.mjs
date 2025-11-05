import superHero from "../models/SuperHero.mjs";
import IRepository from "./IRepository.mjs";

class SuperHeroRepository extends IRepository{
    async obtenerPorId(id){
        return await superHero.findById(id);
    }

    async obtenerTodos(){
        return await superHero.find({});
    }

    async buscarPorAtributo(atributo,valor){
        return await superHero.findOne(atributo,valor);
    }

    async obtenerMayoresDe30(){
        return await superHero.find(edad>30);
    }
}

export default new SuperHeroRepository();