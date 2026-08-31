/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextRequest, NextResponse } from "next/server";
import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "@/firebase/firebase";

const sanitizeForFirestore = <T>(data: T): T => {
  return JSON.parse(
    JSON.stringify(data, (_, value) => (value === undefined ? null : value)),
  );
};

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { userId, title, fields } = body;
  try {
    // const formRef = doc(db, "forms", userId);
    const formRef = collection(db, "forms");
    const cleanFields = fields.map(
      (field: {
        id: any;
        type: any;
        label: any;
        placeholder: any;
        required: any;
        defaultValue: any;
        options: any[];
      }) => ({
        id: field.id,
        type: field.type,
        label: field.label ?? "",
        placeholder: field.placeholder ?? "",
        required: Boolean(field.required),
        defaultValue: field.defaultValue ?? "",
        options: Array.isArray(field.options)
          ? field.options.map((opt: { id: any; value: any; label: any }) => ({
              id: opt.id,
              value: opt.value ?? "",
              label: opt.label ?? "",
            }))
          : [],
      }),
    );

    const payload = sanitizeForFirestore({
      userId,
      title: title || "Form",
      fields: cleanFields,
      status: "Saved",
      updatedAt: serverTimestamp(),
    });

    await addDoc(formRef, payload);
    // await setDoc(formRef , payload , {merge : true})

    return NextResponse.json({
      id: userId,
      userId,
      title,
      fields: cleanFields,
      status: "Saved" as const,
    });
  } catch (error) {
    console.error("Error writing to text database:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 },
    );
  }
}
