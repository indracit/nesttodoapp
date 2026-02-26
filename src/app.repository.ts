import { Injectable,NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {Todo} from "./app.schema";

@Injectable()
export class TodoRepository {
    constructor(@InjectModel(Todo.name) private readonly todoModel : Model<Todo>) {
    }

    async create(data:Partial<Todo>): Promise<Todo>{
        const todo = await this.todoModel.create(data);
        return   todo.save();
    }

    async findAll() : Promise<Todo[]> {
        return this.todoModel.find().exec();
    }

    async updateTodo(data:{id:string}) {
        const updated = await this.todoModel.findByIdAndUpdate(data.id,data,{returnDocument: 'after'})
        if(!updated){
            throw new NotFoundException(`given id is not present in db`);
        }
        console.log(updated);
        return  updated;
    }

    async deleteTodo(data:any){
        const res = await this.todoModel.findByIdAndDelete(data.id).exec();
        if (!res) {
            throw new NotFoundException(`todo ${data.id} not found`);
        }

        console.log(res);
        return res;

    }

}