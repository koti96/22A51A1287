// src/App.js

import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link as RouterLink,
} from "react-router-dom";
import ShortenerPage from "./pages/ShortenerPage";
import StatisticsPage from "./pages/StatisticsPage";
import RedirectHandler from "./components/RedirectHandler";
import { Container, Typography, Box, Link } from "@mui/material";

function App() {
  return (
    <Router>
      <Container>
        <Box sx={{ my: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom>
            URL Shortener
          </Typography>
          <nav>
            <Link component={RouterLink} to="/" sx={{ mr: 2 }}>
              Home
            </Link>
            <Link component={RouterLink} to="/stats">
              Statistics
            </Link>
          </nav>
        </Box>
        <Routes>
          <Route path="/" element={<ShortenerPage />} />
          <Route path="/stats" element={<StatisticsPage />} />
          <Route path="/:shortCode" element={<RedirectHandler />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
