import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../../lib/prisma";

export async function POST(req : NextRequest , res : NextResponse) {
    try{
      const { id , stage} = await req.json();

      const stageDelete = await prisma.stage.delete({
        where : {
            stage : stage 
        }
      });

      


    }
    catch(error : any){
        return NextResponse.json({
            success : false ,
            message : error.message
        } , {status : 500})
    }
    
}