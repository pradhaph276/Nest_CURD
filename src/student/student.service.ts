import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { student } from './Interface/Student.interface';
import { studentDto } from './dto/student.dto';

@Injectable()
export class StudentService {

  constructor(@InjectModel('Student') private StudentModel: Model<student>) {}


    async getstudent():  Promise<student[]>{
        return await this.StudentModel.find().exec();
    }

     async getonestudent(id:string): Promise<student | null>{
        return await this.StudentModel.findById(id).exec();
    }

    async updateonestudent(id:string,data:studentDto): Promise<student | null>{
        return await this.StudentModel.findByIdAndUpdate({_id:id},data,{new:true}).exec();
    }

     async deleteonestudent(id:string): Promise<student | null>{
        return await this.StudentModel.findByIdAndDelete({_id:id}).exec();
    }

     async createstudent(data:studentDto): Promise<student>{
        const student=new this.StudentModel(data);
        return await student.save();
    }
}
