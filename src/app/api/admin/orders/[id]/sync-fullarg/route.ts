import { NextResponse } from "next/server";

import { syncFullarg } from "@/services/checkout-api";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function POST(_request: Request, { params }: RouteParams) {
  const { id } = await params;

  try {
    return NextResponse.json(await syncFullarg(id));
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "No pudimos sincronizar la orden con Fullarg",
      },
      { status: 400 },
    );
  }
}
