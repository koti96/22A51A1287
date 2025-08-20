// src/pages/StatisticsPage.js

import React, { useState, useEffect } from "react";
import { Typography, Box } from "@mui/material";

const StatisticsPage = () => {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    const storedLinks = JSON.parse(localStorage.getItem("shortlinks") || "[]");
    setLinks(storedLinks);
  }, []);

  return (
    <Box>
      <Typography variant="h4">Statistics</Typography>
      {/* You will build the table or list to display the links here */}
      <pre>{JSON.stringify(links, null, 2)}</pre>
    </Box>
  );
};

export default StatisticsPage;
