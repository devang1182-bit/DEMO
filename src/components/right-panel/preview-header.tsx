import { Dispatch, SetStateAction } from "react";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";

interface PreviewHeaderProps {
  isPreviewMode: boolean;
  canEdit: boolean;
  setIsPreviewMode: Dispatch<
    SetStateAction<boolean>
  >;
  onPrint: () => void;
}

const PreviewHeader = ({
  isPreviewMode,
  canEdit,
  setIsPreviewMode,
  onPrint,
}: PreviewHeaderProps) => {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        mb: 3,
        justifyContent: "flex-end",
        alignItems: "center",
      }}
    >
      {canEdit && (
        <Button
          variant={
            isPreviewMode
              ? "outlined"
              : "contained"
          }
          onClick={() =>
            setIsPreviewMode(
              (prev) => !prev,
            )
          }
        >
          {isPreviewMode
            ? "Edit"
            : "Preview"}
        </Button>
      )}

      <Button
        variant="outlined"
        onClick={onPrint}
      >
        Print / PDF
      </Button>
    </Stack>
  );
};

export default PreviewHeader;