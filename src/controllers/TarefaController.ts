import type { Request, Response } from "express";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { tarefaService } from "../service/TarefaService";
class TarefaController{
    async create(req: Request, res: Response){
        try{
            const {title} = req.body;
            const service = new tarefaService;
            const task = await service.create({title});
            return res.status(201).json(task);
        }
        catch (error){
            if(error instanceof Error)
                return res.status(400).json({erro: error.message});
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    async getAll(req: Request, res: Response){
        try{
            const{completed} = req.query;
            const filter = completed !== undefined? completed === "true" : undefined;
            const service = new tarefaService;
            const task = await service.getAll(filter);
            return res.status(200).json(task);
        }
        catch(error){
             if(error instanceof Error)
                return res.status(400).json({erro: error.message});
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    async getById(req:Request, res:Response){
        try{
            const {id} = req.params;
            const idNumber = Number(id)
            const service = new tarefaService;
            const task = await service.getById(idNumber)
            return res.status(200).json(task)
        }
        catch(error){
            if(error instanceof Error){
                return res.status(404).json({erro: error.message});
            }
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025'){
                throw new Error("Tarefa não encontrada")
            }
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    async edit(req:Request, res:Response){
        try{
            const {id} = req.params;
            const idNumber = Number(id);
            const {nome, concluida} = req.body;
            const service = new tarefaService;
            const task = await service.edit(idNumber,nome,concluida);
            return res.status(200).json(task);
        }
        catch(error){
            if(error instanceof Error){
                return res.status(404).json({erro: error.message});
            }
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025'){
                throw new Error("Tarefa não encontrada")
            }
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
    async delete(req:Request, res:Response){
        try{
            const{id} = req.params;
            const idNumber = Number(id);
            const service = new tarefaService;
            const task = await service.delete(idNumber);
            return res.status(204).json(task);
        }
        catch(error){
            if(error instanceof Error){
                return res.status(404).json({erro: error.message});
            }
            if (error instanceof PrismaClientKnownRequestError && error.code === 'P2025'){
                throw new Error("Tarefa não encontrada")
            }
            return res.status(500).json({erro: "Erro desconhecido"});
        }
    }
}
export { TarefaController };