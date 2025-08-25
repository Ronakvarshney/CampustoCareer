import { PrismaClient } from "@prisma/client";
import { roadmap } from "./data";


const prisma = new PrismaClient();
async function main() {
    for(const rm of roadmap){
        await prisma.roadmaps.create({
            data : {
                title : rm.title ,
                description : rm.description ,
                stages : {
                    create : rm.stages.map((st)=>({
                        stage : st.stage ,
                        topics : st.topics
                    }))
                }
            }
        })
    }
     console.log("Roadmaps inserted");
}

main().catch((e)=>console.log(e.message)).finally(async()=> await prisma.$disconnect());