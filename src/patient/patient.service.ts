import { Injectable, NotFoundException } from '@nestjs/common';
import { Patient, PatientDocument } from './schemas/patient.schema';
import { InjectModel } from '@nestjs/mongoose';
import mongoose from 'mongoose';
import { PatientDto } from './dto/PatientDto';

@Injectable()
export class PatientService {
    constructor(@InjectModel(Patient.name) private PatientModel: mongoose.Model<PatientDocument> ){}

    async findAllPatient(): Promise<Patient[]>{
        const data = await this.PatientModel.find();
        return data
    }

    async createPatient(patient: Patient): Promise<Patient>{
        const res = await this.PatientModel.create(patient);
        return res
    }

    async findPatentById(id: string): Promise<Patient>{
        const patieent = await this.PatientModel.findById(id);
        if(!patieent){
            throw new NotFoundException('Patient not found')
        }
        return patieent
    }

    async updatePatient(id: string, patientDto: PatientDto): Promise<PatientDocument>{
        return await this.PatientModel.findByIdAndUpdate(id, patientDto, { new: true, runValidators: true})
    }

    async deletePatient(id: string): Promise<PatientDocument>{
        return this.PatientModel.findByIdAndDelete(id)
    }
}
