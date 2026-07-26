import type { Request, Response } from "express";
import { TarefaService } from "../service/TarefaService.js";
import type { Tarefa } from "../types/type.js";
class TarefaController{
    create(req: Request, res: Response){
        try{
            const {nome} = req.body;
            const service = new TarefaService;
            const tarefa = service.create({nome});
            return res.status(201).json(tarefa);
        }
        catch (error){
            if(error instanceof Error)
                return res.status(400).json({erro: error.message});
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    list(req: Request, res: Response){
        try{
            const{concluida} = req.query;
            const filtro = concluida !== undefined? concluida === "true" : undefined;
            const service = new TarefaService;
            const tarefa = service.list(filtro);
            return res.status(200).json(tarefa);
        }
        catch(error){
             if(error instanceof Error)
                return res.status(400).json({erro: error.message});
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    findById(req:Request, res:Response){
        try{
            const {id} = req.params;
            const idNumber = Number(id)
            const service = new TarefaService;
            const tarefa = service.findById(idNumber)
            return res.status(200).json(tarefa)
        }
        catch(error){
            if(error instanceof Error)
                return res.status(404).json({erro: error.message});
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    edit(req:Request, res:Response){
        try{
            const {id} = req.params;
            const idNumber = Number(id);
            const {nome, concluida} = req.body;
            const service = new TarefaService;
            const tarefa = service.edit(idNumber,nome,concluida);
            return res.status(200).json(tarefa);
        }
        catch(error){
            if(error instanceof Error)
                return res.status(404).json({erro: error.message});
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    delete(req:Request, res:Response){
        try{
            const{id} = req.params;
            const idNumber = Number(id);
            const service = new TarefaService;
            const tarefa = service.delete(idNumber);
            return res.status(204).json(tarefa);
        }
        catch(error){
            if(error instanceof Error)
                return res.status(404).json({erro: error.message});
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
}
export { TarefaController };