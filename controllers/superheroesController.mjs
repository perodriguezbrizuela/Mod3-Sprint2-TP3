import { obtenerSuperheroePorId,obtenerTodosLosSuperheroes, obtenerSuperheroesMayoresDe30, buscarSuperheroesPorAtributo } from "../services/superheroService.mjs";

import { renderizarSuperheroe, renderizarListaSuperheroes } from "../views/responseView.mjs";

export async function obtenerSuperheroePorIdController(req,res){
    try{
        const {id} = req.params;
        if(!superheroe){
            return res.status(404).send({mensaje:'Superheroe no encontrado'});
        }

        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch(error){

        res.status(500).send({mensaje:'Error al obtener el superheroe',error:error.message});
    }

}


export async function obtenerTodosLosSuperheroesController(req,res) {
    try{
        const superheroes = await obtenerTodosLosSuperheroes();
        const superheroeFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroeFormateados);
    }catch(error){
        res.status(500).send({mensaje:'Error al obtener los superheros',error:error.message});
    }
}

export async function buscarSuperheroesPorAtributoController(req,res) {
    try{
        const {atributo,valor} = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo,valor);
        if(superheroes.length === 0){
            return res.status(400).send({mensaje:'No se encontraron superheroes con ese atributo'});
        }
        const superheroeFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroeFormateados);
    }catch(error){
        res.status(500).send({mensaje:'Error al buscar los superheroes:',error:error.message});
    }
    
}

export async function obtenerSuperheroesMayoresDe30Controller() {
    try{
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if(superheroes.length === 0){
            return res.status(404).send({mensaje:'No se encontraron superheroes mayores de 30'});
        }
        const superheroeFormateados = renderizarListaSuperheroes(superheroes);
        res.status(200).json(superheroeFormateados);

    }catch(error){
        res.status(500).send({mensaje:'Error al obtener superheroes mayores de 30', error:error.message});
    }
    
}