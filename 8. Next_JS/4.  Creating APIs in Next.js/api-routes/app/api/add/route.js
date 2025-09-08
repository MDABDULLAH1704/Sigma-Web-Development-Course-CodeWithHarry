// Website Link :- https://nextjs.org/docs/app/api-reference/file-conventions/route

import { NextResponse } from "next/server";

export async function POST(request) {
    let data = await request.json()
    console.log(data)
    return NextResponse.json({ success: true, data })
}
