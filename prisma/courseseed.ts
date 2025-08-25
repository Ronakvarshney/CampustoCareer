import { prisma } from "../lib/prisma";
import { jobs } from "./data";



async function main() {
    for (const jb of jobs) {
        await prisma.jobs.create({
            data: {
                title: jb.title,
                positions: jb.positions,
                jobs: {
                    create: jb.jobs.map((j) => ({
                        title: j.title,
                        type: j.type,
                        location: j.location,
                        company: j.company,
                        salary: j.salary,
                        hr_name: j.hr_name,
                        opening_date: j.opening_date,
                        last_date: j.last_date,
                        skills_required: j.skills_required,
                        apply_link: j.apply_link
                    }))
                }
            }
        })
    }

}

main().catch((e)=>console.log(e)).finally(async()=> await prisma.$disconnect());