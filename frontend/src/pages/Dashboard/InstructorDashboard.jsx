import { Box, Button, Container, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

function InstructorDashboard() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)", // 🌈 same gradient
        overflowX: "hidden",
      }}
    >
      <Container maxWidth="md">
        <Box
          sx={{
            textAlign: "center",
            p: 5,
            borderRadius: 3,
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            background: "#fff",
          }}
        >
          <Typography
            variant="h3"
            gutterBottom
            sx={{ color: "#1565c0", fontWeight: "bold" }}
          >
            🧑‍🏫 Instructor Dashboard
          </Typography>

          <Typography
            variant="body1"
            sx={{ mt: 2, mb: 4, color: "#424242" }}
          >
            Manage your courses, view details, and create new lessons to share with your students.
          </Typography>

          <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
            <Button
              variant="contained"
              sx={{
                backgroundColor: "#1976d2",
                "&:hover": { backgroundColor: "#1565c0" },
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontWeight: "bold",
              }}
              onClick={() => navigate("/courses/add")}
            >
              ➕ Add New Course
            </Button>

            <Button
              variant="outlined"
              sx={{
                color: "#1976d2",
                borderColor: "#1976d2",
                "&:hover": { borderColor: "#1565c0", color: "#1565c0" },
                px: 4,
                py: 1.5,
                borderRadius: 2,
                fontWeight: "bold",
              }}
              onClick={() => navigate("/courses")}
            >
              📚 View Courses
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

export default InstructorDashboard;
