import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { StudentService } from './student.service';
import type { studentDto } from './dto/student.dto';
import { student } from './Interface/Student.interface';


@Controller('student')
export class StudentController {

    constructor(private readonly StudentService:StudentService){}

    @Get()
    async getAllStudent(): Promise<student[]>{
        return await this.StudentService.getstudent();
    }

     @Get(':id')
    async getonestudent(@Param('id') id:string): Promise<student | null>{
        return await this.StudentService.getonestudent(id);
    }

     @Put(':id')
    async updateonestudent(@Param('id') id:string,@Body() data:studentDto): Promise<student | null>{
        return await this.StudentService.updateonestudent(id,data);
    }

    @Delete(':id')
    async deleteonestudent(@Param('id') id:string): Promise<student | null>{
        return await this.StudentService.deleteonestudent(id);
    }

    @Post()
    async createStudent(@Body() data:studentDto): Promise<student>{
         return await this.StudentService.createstudent(data);
    }
}
