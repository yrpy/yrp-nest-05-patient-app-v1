import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { PatientService } from './patient.service';
import { Patient, PatientDocument } from './schemas/patient.schema';
import { PatientDto } from './dto/PatientDto';

@Controller('patients')
export class PatientController {
    constructor(private patientService: PatientService){}

    @Get()
    async getAllPatients(): Promise<Patient[]>{
        return this.patientService.findAllPatient()
    }

    @Post()
    async createPatient(@Body() patientDto: PatientDto): Promise<Patient>{
        return this.patientService.createPatient(patientDto)
    }

    @Get(':id')
    async getPatient(@Param('id') id: string): Promise<Patient>{
        const res = this.patientService.findPatentById(id)
        return res
    }

    @Put(':id')
    async updatePatient(@Param('id') id: string, @Body() patientDto: PatientDto): Promise<PatientDocument>{
        return this.patientService.updatePatient(id, patientDto)
    }

    @Delete(':id')
    async deletePatient(@Param('id') id: string){
        return this.patientService.deletePatient(id)
    }
}
