import { Controller, Get , Post , Body} from '@nestjs/common';
import { AppService } from './app.service';

@Controller('/todo')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/all')
  async getAllTodo() {
    return await this.appService.findAllTodos()
  }

  @Post()
  createTodo(@Body() body: any){
      console.log(body);
      return this.appService.createTodo(body)
  }

  @Post('/updateTodo')
    updateTodo(@Body() body: any){
        console.log(body);
        return this.appService.updateTodo(body)
  }

  @Post('/deleteTodo')
    deleteTodo(@Body() body: any){
    console.log(body);
    return this.appService.deleteTodo(body)
  }
}
