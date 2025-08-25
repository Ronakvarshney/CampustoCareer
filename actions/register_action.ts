"use server"
import { RegisterSchema } from "@/(interfaces)"
import z, { email, success, ZodError } from "zod"
import { prisma } from "../lib/prisma"
import{hash} from 'bcrypt'

const formSchema = z.object({
    name: z.string().trim().min(3).max(40),
    email: z.email({ message: "invalid email" }),
    password: z.string().min(6, { message: "Password must be greater than 6 characters" })
        .max(20, { message: "Password must be less than 20 characters" })
        .refine((val) => /[a-z]/.test(val), { message: "Password must contains atleast one lowercase letter " })
        .refine((val) => /[A-Z]/.test(val), { message: "password must contains atleast one capital letter" })
        .refine((val) => /\d/.test(val), { message: "password must contains atleast one digit" }),
    confirmpassword: z.string().min(6, { message: "Atleast of 6 characters" }).max(20 , {message: "Password must be less than 20 characters"})

})




export const Register = async (formData: FormData) => {
    try {
        const userdata: RegisterSchema = {
            name: formData.get("name") as string,
            email: formData.get("email") as string,
            password: formData.get("password") as string,
            confirmpassword: formData.get("confirmpassword") as string
        };

        const validatedata = formSchema.parse(userdata);
        if(!validatedata){
            return {success : false , message : "data is not validate"};
        }

        const exisitingUser = await prisma.user.findUnique({
            where : {
                email  : userdata.email
            }
        });

        if(exisitingUser){
            return {success : false , message : "Student already exists, please signIn"}
        };

        if(userdata.password != userdata.confirmpassword){
            return {success : false ,
                message : "password not matches"
            }
        };
        const hashpassword = await hash(userdata.password , 10);

        const newUser = await prisma.user.create({
            data : {
                name : userdata.name ,
                email : userdata.email ,
                password : hashpassword,

            }
        })

        return { success: true, message: "user registered" , User : newUser };
    }
    catch (error) {
        if (error instanceof z.ZodError) {
            const treeError = z.treeifyError(error);
            return { success: false, errors: treeError };
        }
        return { success: false, message: error }

    }
}