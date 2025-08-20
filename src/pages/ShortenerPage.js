// src/pages/ShortenerPage.js

import React, { useState } from "react";
import { TextField, Button, Box, Alert } from "@mui/material";
import { log } from "../middleware/logger";

const ShortenerPage = () => {
  const [longUrl, setLongUrl] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [validity, setValidity] = useState("30");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleShorten = () => {
    setError("");
    setSuccess("");
    log("info", "component", "User clicked Shorten button");

    if (
      !longUrl ||
      !(longUrl.startsWith("http://") || longUrl.startsWith("https://"))
    ) {
      setError("Please enter a valid URL (e.g., https://example.com)");
      log("error", "component", "Invalid URL format provided");
      return;
    }

    const shortCode = customCode || Math.random().toString(36).substring(2, 8);
    const links = JSON.parse(localStorage.getItem("shortlinks") || "[]");

    if (links.some((link) => link.id === shortCode)) {
      setError(`Custom code '${shortCode}' is already taken.`);
      log("error", "state", `Shortcode collision for: ${shortCode}`);
      return;
    }

    const now = new Date();
    const parsedValidity = parseInt(validity, 10) || 30;
    const expiresAt = new Date(
      now.getTime() + parsedValidity * 60 * 1000
    ).getTime();

    const newLink = {
      id: shortCode,
      longUrl: longUrl,
      shortUrl: `${window.location.origin}/${shortCode}`,
      createdAt: now.getTime(),
      expiresAt: expiresAt,
      clicks: [],
    };

    links.push(newLink);
    localStorage.setItem("shortlinks", JSON.stringify(links));
    setSuccess(`Successfully created link: ${newLink.shortUrl}`);
    log("info", "state", `New link created with id: ${shortCode}`);
  };

  return (
    <Box component="form" noValidate autoComplete="off" sx={{ mt: 3 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {success}
        </Alert>
      )}

      <TextField
        label="Enter Long URL"
        variant="outlined"
        fullWidth
        margin="normal"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
      />
      <TextField
        label="Custom Shortcode (Optional)"
        variant="outlined"
        fullWidth
        margin="normal"
        value={customCode}
        onChange={(e) => setCustomCode(e.target.value)}
      />
      <TextField
        label="Validity (in minutes, default 30)"
        type="number"
        variant="outlined"
        fullWidth
        margin="normal"
        value={validity}
        onChange={(e) => setValidity(e.target.value)}
      />

      <Button variant="contained" onClick={handleShorten} size="large">
        Shorten
      </Button>
    </Box>
  );
};

export default ShortenerPage;
