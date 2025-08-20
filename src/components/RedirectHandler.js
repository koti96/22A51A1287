// src/components/RedirectHandler.js
import { Typography } from "@mui/material";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { log } from "../middleware/logger";

const RedirectHandler = () => {
  const { shortCode } = useParams();

  useEffect(() => {
    const performRedirect = async () => {
      log("info", "page", `Redirect attempt for shortcode: ${shortCode}`);
      const links = JSON.parse(localStorage.getItem("shortlinks") || "[]");
      const link = links.find((l) => l.id === shortCode);

      if (link) {
        if (new Date().getTime() > link.expiresAt) {
          log(
            "error",
            "page",
            `Attempted to access expired link: ${shortCode}`
          );
          document.body.innerHTML = `<h1>Error: This link has expired.</h1>`;
          return;
        }

        let location = "Unknown";
        try {
          const response = await fetch("https://ipapi.co/json/");
          const geoData = await response.json();
          location = `${geoData.city}, ${geoData.country_name}`;
        } catch (e) {
          log("error", "api", "Geolocation API failed");
        }

        const clickData = {
          timestamp: new Date().getTime(),
          referrer: document.referrer || "Direct",
          location,
        };
        link.clicks.push(clickData);

        const updatedLinks = links.map((l) => (l.id === shortCode ? link : l));
        localStorage.setItem("shortlinks", JSON.stringify(updatedLinks));

        log("info", "api", `Redirecting ${shortCode} to ${link.longUrl}`);
        window.location.href = link.longUrl;
      } else {
        log("error", "page", `Shortcode not found: ${shortCode}`);
        document.body.innerHTML = `<h1>Error: URL not found.</h1>`;
      }
    };

    performRedirect();
  }, [shortCode]);

  return <Typography>Redirecting...</Typography>;
};

export default RedirectHandler;
