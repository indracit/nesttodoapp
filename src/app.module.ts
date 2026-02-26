import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import {TodoRepository} from './app.repository';
import {Todo,TodoSchema} from "./app.schema";


@Module({
  imports: [
      MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost/nest'),
      MongooseModule.forFeature([{ name: Todo.name, schema: TodoSchema }]),
      ConfigModule.forRoot({
          isGlobal: true,
          envFilePath:['.env'],
      })
  ],
  controllers: [AppController],
  providers: [AppService,TodoRepository],
})
export class AppModule {}
