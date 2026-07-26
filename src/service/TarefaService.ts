import type { Tarefa } from "../types/type.js";
interface criarTarefa{
    nome: string
}
let bancoDeDadosArray:Tarefa[] = [];
class TarefaService{
    create({nome}:criarTarefa){
        if(!nome){
            throw new Error("É necessário um nome para a tarefa");
        }
        const novaTarefa = {id : Math.random(), nome, concluida: false};
        bancoDeDadosArray.push(novaTarefa);
        return novaTarefa;
    }
    list(concluida?:boolean):Tarefa[]{
        if(concluida === undefined)
            return bancoDeDadosArray;

        return bancoDeDadosArray.filter(tarefa=>tarefa.concluida===concluida);
    }
    findById(id:number): Tarefa{
        const tarefaId = bancoDeDadosArray.find(tarefa => tarefa.id === id)
        if(tarefaId === undefined){
            throw new Error("É necessário que a tarefa exista !");
        }
        return tarefaId;
    }
    edit(id:number, nome:string, concluida:boolean): Tarefa | undefined {
        const tarefaEditada = bancoDeDadosArray.find(tarefa=> tarefa.id === id);
        if(!tarefaEditada){
            throw new Error("Tarefa não encontrada");
        }
        tarefaEditada.nome = nome;
        tarefaEditada.concluida = concluida;
        return tarefaEditada;
    }
    delete(id:number): void{
        const tarefaDeletada = bancoDeDadosArray.find(tarefa=> tarefa.id === id);
        if(!tarefaDeletada){
            throw new Error ("Tarefa não encontrada");
        }
        bancoDeDadosArray = bancoDeDadosArray.filter(tarefa => tarefa.id !== id);
    }
}
export {TarefaService};