import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

@Schema()
export class Blog {
    @Prop({required : true})
    title : string;

    @Prop({required : true})
    description : string;

    @Prop()
    date : string;
};

export const BlogSchema = SchemaFactory.createForClass(Blog);