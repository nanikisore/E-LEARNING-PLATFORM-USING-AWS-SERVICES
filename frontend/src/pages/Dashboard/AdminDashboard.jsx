import React from "react";
import { Box, Typography } from "@mui/material";

function AdminDashboard() {
  return (
    <Box sx={{ mt: 8, p: 4 }}>
      <Typography variant="h4">Admin Dashboard</Typography>
      <Typography sx={{ mt: 2 }}>
        Welcome, Admin! Here you can manage users, courses, and system data.
      </Typography>
    </Box>
  );
}

export default AdminDashboard;
