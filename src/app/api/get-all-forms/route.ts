import { db } from "@/firebase/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const userId = searchParams.get("userId");

  try {
    const q = query(collection(db, "forms"), where("userId", "==", userId));
    const querySnapshot = await getDocs(q);
    if (querySnapshot.empty) {
      return null;
    }
    const Data = querySnapshot.docs.map((doc) => {
      console.log(doc.id, " => ", doc.data());
    });

    return NextResponse.json({Data});
  } catch (error) {
    console.error("Error writing to text database:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
