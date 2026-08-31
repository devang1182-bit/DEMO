"use client";

import { Button, Typography } from "@mui/material";
import { Home, ArrowBack } from "@mui/icons-material";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="notFound">
      <div className="content">
        <Typography
          variant="h1"
          className="errorCode"
        >
          404
        </Typography>

        <Typography
          variant="h4"
          className="title"
        >
          Page Not Found
        </Typography>

        <Typography className="description">
          Sorry, we could not find the page you are looking for.
          It may have been moved, deleted, or the URL may be incorrect.
        </Typography>

        <div className="actions">
          <Button
            variant="outlined"
            startIcon={<ArrowBack />}
            onClick={() => router.back()}
          >
            Go Back
          </Button>

          <Button
            variant="contained"
            startIcon={<Home />}
            onClick={() => router.push("/")}
          >
            Go Home
          </Button>
        </div>
      </div>
    </main>
  );
}