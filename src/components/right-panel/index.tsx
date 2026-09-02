"use client";

import { useState } from "react";

import { useAppSelector } from "@/hooks/selector";

import PreviewHeader from "./preview-header";
import FormRenderer from "./form-renderer";

const RightPanel = () => {
  const {
    title,
    description,
    fields,
    status,
  } = useAppSelector((state) => state.form);

  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const [formValues, setFormValues] = useState<
    Record<string, string>
  >({});

  const [formErrors, setFormErrors] = useState<
    Record<string, string>
  >({});

  /*
   * canEdit:
   * The user can modify the form definition.
   *
   * Only Draft forms can be edited.
   * Preview mode also disables editing.
   */
  const canEdit =
    status === "Draft" && !isPreviewMode;

  /*
   * isPreview:
   * The actual form fields are interactive.
   *
   * Saved forms are always treated as preview/view mode.
   */
  const isPreview =
    status === "Saved" || isPreviewMode;

  const handleValueChange = (
    fieldId: string,
    value: string,
  ) => {
    /*
     * Don't allow changing actual form values
     * while editing the form definition.
     */
    if (!isPreview) return;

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
        errors[field.id] =
          `${field.label} is required`;
      }
    });

    setFormErrors(errors);

    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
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
        canEdit={status === "Draft"}
        setIsPreviewMode={setIsPreviewMode}
        onPrint={handlePrint}
      />

      <FormRenderer
        title={title}
        description={description}
        fields={fields}
        isEditable={canEdit}
        isPreview={isPreview}
        formValues={formValues}
        formErrors={formErrors}
        onValueChange={handleValueChange}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default RightPanel;