import { NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";

// export async function GET() {
//     const userData = await prisma.user.findMany();
//     return NextResponse.json({
//         status: 200,
//         message: "Get all user Success",
//         payload: userData
//     })
// }
export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const name = searchParams.get("name");

    const searchByName = await prisma.user.findMany({
        where: name ? {
            name: {
                contains: name,
                mode: "insensitive"
            }
        } : {}
    });
    return NextResponse.json({
        status: 200,
        message: "Search user successfully",
        payload: searchByName
    });
}




export async function POST(request) {
    const body = await request.json();
    const addUser = await prisma.user.create({
        data: {
            name: body.name,
            email: body.email
        },
    });

    return NextResponse.json({
        status: 200,
        message: "Create user successfully",
        payload: addUser,
    });
}

