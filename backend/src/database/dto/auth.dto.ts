import {validate, Contains, IsInt, Length, IsEmail, IsFQDN, IsDate, Min, Max, IsNotEmpty} from "class-validator";

export class RegisterDto {
    @IsNotEmpty()
    name: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @Length(6, 100)
    @IsNotEmpty()
    password: string;

   
}


export class LoginDto {
    
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @Length(6, 100)
    @IsNotEmpty()
    password: string;

   
}