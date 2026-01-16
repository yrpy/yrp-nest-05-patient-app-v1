import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";

export type PatientDocument = Patient & Document | null

@Schema()
export class Patient{
    @Prop({ required: true})
    name: string

    @Prop({ required: true})

    @Prop({required: true})
    visited_purpose: string;

    @Prop({ required: true })
    age: number;

    @Prop({required: true})
    phone: number;

    @Prop({ required: true })
    given_medicine: string;

    @Prop({ required: true })
    previous_visited: boolean;
}

export const PatientSchema = SchemaFactory.createForClass(Patient)

    