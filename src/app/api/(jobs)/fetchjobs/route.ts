import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../../lib/prisma";
import { success } from "zod";
import axios from "axios";
import { jobs } from "../../../../../prisma/data";


export async function GET(req: NextRequest, res: NextResponse) {
    try {
        const fetch = await prisma.jobs.findMany();

        if (!fetch) {
            return NextResponse.json({
                success: false,
                message: "jobs not exists"
            })
        };

        return NextResponse.json({
            success: true,
            message: "jobs fetches successfully",
            jobs: fetch
        })

    }
    catch (error: unknown) {
        return NextResponse.json({
            success: false,
            message: error
        })
    }
}


export async function POST(req: NextRequest, res: NextResponse) {
    try {
        const { id } = await req.json();

        if (!id) {
            return NextResponse.json({
                success: false,
                message: 'id not found'
            })
        };

        const job = await prisma.jobs.findFirst({
            where: { id },
            include: {
                jobs : true
            }
        });

        if(!jobs){
            return NextResponse.json({
                success : false ,
                message : "jobs not found"
            })
        };

        return NextResponse.json({
            success : true ,
            message : "jobs list found" ,
            list : job
        })

    }
    catch (error: unknown) {
        return NextResponse.json({
            success: false,
            message: error
        })
    }

}