import { db } from "@/firebase/firebase";

import { collection, getDocs, orderBy, query } from "firebase/firestore";

import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required" },
        { status: 400 },
      );
    }

    const formsRef = collection(db, "users", userId, "forms");

    const formsQuery = query(formsRef, orderBy("updatedAt", "desc"));

    const snapshot = await getDocs(formsQuery);

    const data = snapshot.docs.map((doc) => {
      const docData = doc.data();

      return {
        id: doc.id,
        userId: docData.userId,
        title: docData.title ?? "",
        description: docData.description ?? "",
        fields: docData.fields ?? [],
        status: docData.status ?? "Draft",

        createdAt: docData.createdAt?.toDate?.()?.toISOString() ?? null,

        updatedAt: docData.updatedAt?.toDate?.()?.toISOString() ?? null,
      };
    });

    return NextResponse.json({
      data,
    });
  } catch (error) {
    console.error("Error fetching forms:", error);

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
