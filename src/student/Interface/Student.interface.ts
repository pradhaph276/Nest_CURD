import {Document} from 'mongoose';

export interface student extends Document{
    readonly name:string;
    readonly age:number;
    readonly city:string;
    readonly initial:string;
}