import { NextRequest, NextResponse } from "next/server";

import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";

import { db } from "@/firebase/firebase";

type FormStatus = "Draft" | "Saved";

interface FieldOption {
  id: string;
  value: string;
  label: string;
}

interface Field {
  id: string;
  type: string;
  label: string;
  placeholder?: string;
  required: boolean;
  defaultValue?: string;
  options?: FieldOption[];
}

interface RequestBody {
  userId: string;
  formId?: string;
  title: string;
  description?: string;
  fields: Field[];
  status: FormStatus;
}

const cleanFields = (fields: Field[]): Field[] => {
  return fields.map((field) => ({
    id: field.id,
    type: field.type,
    label: field.label ?? "",
    placeholder: field.placeholder ?? "",
    required: Boolean(field.required),
    defaultValue: field.defaultValue ?? "",
    options:
      field.type === "select" || field.type === "radio"
        ? (field.options ?? []).map((option) => ({
            id: option.id,
            value: option.value ?? "",
            label: option.label ?? "",
          }))
        : [],
  }));
};

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as RequestBody;

    const {
      userId,
      formId,
      title,
      description,
      fields,
      status,
    } = body;


    if (!userId) {
      return NextResponse.json(
        {
          message: "User ID is required",
        },
        { status: 400 },
      );
    }

    if (!title?.trim()) {
      return NextResponse.json(
        {
          message: "Form title is required",
        },
        { status: 400 },
      );
    }

    if (!Array.isArray(fields)) {
      return NextResponse.json(
        {
          message: "Fields must be an array",
        },
        { status: 400 },
      );
    }

    if (status !== "Draft" && status !== "Saved") {
      return NextResponse.json(
        {
          message: "Invalid form status",
        },
        { status: 400 },
      );
    }

    const cleanFieldsData = cleanFields(fields);

    if (!formId) {
      const formsRef = collection(
        db,
        "users",
        userId,
        "forms",
      );

      const formData = {
        userId,
        title: title.trim(),
        description: description?.trim() ?? "",
        fields: cleanFieldsData,
        status,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      const documentReference = await addDoc(
        formsRef,
        formData,
      );

      return NextResponse.json(
        {
          id: documentReference.id,
          userId,
          title: title.trim(),
          description: description?.trim() ?? "",
          fields: cleanFieldsData,
          status,
        },
        { status: 201 },
      );
    }


    const formRef = doc(
      db,
      "users",
      userId,
      "forms",
      formId,
    );

    const existingForm = await getDoc(formRef);

    if (!existingForm.exists()) {
      return NextResponse.json(
        {
          message: "Form not found",
        },
        { status: 404 },
      );
    }

    const existingData = existingForm.data();


    if (existingData.status === "Saved") {
      return NextResponse.json(
        {
          message: "Saved forms cannot be edited",
        },
        { status: 403 },
      );
    }


    const updateData = {
      title: title.trim(),
      description: description?.trim() ?? "",
      fields: cleanFieldsData,
      status,
      updatedAt: serverTimestamp(),
    };

    await setDoc(
      formRef,
      updateData,
      {
        merge: true,
      },
    );

    return NextResponse.json({
      id: formId,
      userId,
      title: title.trim(),
      description: description?.trim() ?? "",
      fields: cleanFieldsData,
      status,
    });
  } catch (error) {
    console.error("Error saving form:", error);

    return NextResponse.json(
      {
        message: "Internal Server Error",
      },
      { status: 500 },
    );
  }
}