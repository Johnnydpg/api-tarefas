import {prisma} from "../config/prismaClient"
interface createTaskDTO{
    title: string
}
class tarefaService{
    async create(data:createTaskDTO){
        if(data.title.trim() === ""){
            throw new Error("É necessário um nome para a tarefa");
        }
        return prisma.task.create({data,});
    }
    async getAll(completed?:boolean){
        return prisma.task.findMany( {where : completed !== undefined? {completed} : {}});
    }
    async getById(id:number){
        return prisma.task.findUnique({where : { id }});
    }
    async edit(id:number, title:string, completed:boolean) {
        return prisma.task.update({where : { id }, data: {title, completed}});
    }
    async delete(id:number): Promise<void>{
        await prisma.task.delete({ where : {id}})
    }
}
export {tarefaService};