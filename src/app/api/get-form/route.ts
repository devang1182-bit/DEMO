import { db } from "@/firebase/firebase";

import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  NextRequest,
  NextResponse,
} from "next/server";

export async function GET(
  request: NextRequest
) {
  try {
    const {searchParams} = request.nextUrl
    const  userId  = searchParams.get("userId");
    const  formId  = searchParams.get("formId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 },
      );
    }

    if (!formId) {
      return NextResponse.json(
        { error: "Form ID is required" },
        { status: 400 },
      );
    }

    const formRef = doc(
      db,
      "users",
      userId,
      "forms",
      formId,
    );

    const snapshot = await getDoc(formRef);

    if (!snapshot.exists()) {
      return NextResponse.json(
        {
          error: "Form not found",
        },
        {
          status: 404,
        },
      );
    }

    const docData = snapshot.data();

    const data = {
      id: snapshot.id,
      userId: docData.userId,
      title: docData.title ?? "",
      description: docData.description ?? "",
      fields: docData.fields ?? [],
      status: docData.status ?? "Draft",

      createdAt:
        docData.createdAt
          ?.toDate?.()
          ?.toISOString() ?? null,

      updatedAt:
        docData.updatedAt
          ?.toDate?.()
          ?.toISOString() ?? null,
    };

    return NextResponse.json({
      data,
    });
  } catch (error) {
    console.error(
      "Error fetching form:",
      error,
    );

    return NextResponse.json(
      {
        error: "Internal Server Error",
      },
      {
        status: 500,
      },
    );
  }
}