import { Injectable } from '@nestjs/common';
import {TodoRepository} from './app.repository';

@Injectable()
export class AppService {
    constructor(private readonly todoRepo: TodoRepository) {}

    getHello(): string {
    return 'Hello World!';
  }

  async createTodo (data:any) {
    return await this.todoRepo.create(data);
  }

  async findAllTodos(): Promise<any[]> {
        return await this.todoRepo.findAll()
  }

  async updateTodo(data:any){
        return await this.todoRepo.updateTodo(data);
  }

  async deleteTodo(data:any){
        return await this.todoRepo.deleteTodo(data);
  }

}
