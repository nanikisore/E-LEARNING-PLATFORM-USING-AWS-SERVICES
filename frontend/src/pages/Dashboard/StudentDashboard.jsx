import React from "react";
import { Box, Typography } from "@mui/material";

function StudentDashboard() {
  return (
    <Box sx={{ mt: 8, p: 4 }}>
      <Typography variant="h4">Student Dashboard</Typography>
      <Typography sx={{ mt: 2 }}>
        Welcome, Student! Here are your enrolled courses and progress.
      </Typography>
    </Box>
  );
}

export default StudentDashboard;
