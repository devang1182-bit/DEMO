"use client";

import { useState } from "react";
import { useAppSelector } from "@/hooks/selector";

import PreviewHeader from "./preview-header";
import FormRenderer from "./form-renderer";

const RightPanel = () => {
  const { title, description, fields, status } = useAppSelector(
    (state) => state.form,
  );

  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  const isEditable = status === "Draft";

  const handleValueChange = (fieldId: string, value: string) => {
    setFormValues((prev) => ({
      ...prev,
      [fieldId]: value,
    }));

    setFormErrors((prev) => ({
      ...prev,
      [fieldId]: "",
    }));
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};

    fields.forEach((field) => {
      if (!field.required) return;

      const value = formValues[field.id];

      if (!value?.trim()) {
        errors[field.id] = `${field.label} is required`;
      }
    });

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) return;

    console.log("Form values:", formValues);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      <PreviewHeader
        isPreviewMode={isPreviewMode}
        setIsPreviewMode={setIsPreviewMode}
        onPrint={handlePrint}
      />

      <FormRenderer
        title={title}
        description={description}
        fields={fields}
        isEditable={isEditable && !isPreviewMode}
        formValues={formValues}
        formErrors={formErrors}
        onValueChange={handleValueChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default RightPanel;