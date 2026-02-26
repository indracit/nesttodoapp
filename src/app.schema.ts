import { Prop, Schema, SchemaFactory} from '@nestjs/mongoose';
import {Document } from 'mongoose';


@Schema({timestamps: true})
export class Todo extends Document {
    @Prop({ required: true })
    todoName: string;

    @Prop({ required: true })
    done: boolean;

    @Prop({ required: true })
    description: string;
}

export const TodoSchema = SchemaFactory.createForClass(Todo);

