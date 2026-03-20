import { NextResponse } from "next/server";
import prisma from "../../../../../lib/prisma";

export async function GET(_, { params }) {
    const { id } = await params;
    const user = await prisma.user.findUnique({
        where: {
            id: Number(id)
        }
    });
    return NextResponse.json({
        status: 200,
        message: `Get user by ${id} is successfully`,
        payload: user
    });

}

export async function DELETE(_, { params }) {
    const { id } = await params;
    await prisma.user.delete({
        where: {
            id: Number(id)
        }
    });
    return NextResponse.json({
        status: 200,
        message: `Delete user id ${id} is successfully `,

    })
}
export async function PUT(request, { params }) {
    const { name, email } = await request.json();
    const { id } = await params;
    const update = await prisma.user.update({
        data: { name, email },
        where: {
            id: +id
        }
    });
    return NextResponse.json({
        status: 200,
        message: `User id ${id} update successfully `,
        payload: update
    })
}