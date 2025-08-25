import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../../lib/prisma";


export async function GET( req : NextRequest ,  res : NextResponse) {
    try{
        const {id} = await req.json();
        if(!id){
            return NextResponse.json({
                success : false ,
                message : "id not found"
            } , {status : 404})
        }

        const roadmap = await prisma.roadmaps.findUnique({
            where : {
                id : id
            }
        });
        if(!roadmap){
            return NextResponse.json({
                success : "false",
                message : "roadmap not exists"
            } , {status : 500})
        };

        return NextResponse.json({
            success :true ,
            message : "roadmap fetches",
            roadmap : roadmap
        } , {status : 200})
    }
    catch(error : any){
        return NextResponse.json({
            success : false ,
            message : error.message
        } , {status : 500})
    }
    
}

export async function POST(req: NextRequest) {
  try {
    const { title } = await req.json();
    const withSpace = title.replace(/([a-z])([A-Z])/g, "$1 $2") ;
    console.log(withSpace)

    const data = await prisma.roadmaps.findFirst({
      where: {
        title: withSpace,
      },
      include : {stages : true}
    });

    return NextResponse.json(
      {
        success: true,
        message : "roadmap fetches" ,
        roadmap: data,
      },
      { status: 200 }
    );
  } catch (error: any) {
    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 }
    );
  }
}
