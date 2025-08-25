import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";

export async function GET(req : NextRequest , res : NextResponse) {
    try{
       const roadmap = await prisma.roadmaps.findMany({
        include : {stages : true}
       });
       if(roadmap.length === 0){
        return NextResponse.json({
            success : false ,
            message : "Roadmaps not Finds"
        } , {status : 500})
       };

       return NextResponse.json({
        success : true ,
        message : "roadmaps fetches successfully",
        roadmaps : roadmap
       } , {status : 200})
    }
    catch(error : any){
        return NextResponse.json({
            success : false ,
            message : error.message
        } , {status : 500})
    }
    
}