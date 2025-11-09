import { Button, Box, Typography, Container } from "@mui/material";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw", // 👈 ensures full width
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)", // light gradient
        overflowX: "hidden", // prevent scrollbars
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
            🎓 Welcome to the Student Learning Management System
          </Typography>

          <Typography variant="body1" sx={{ mt: 2, mb: 4, color: "#424242" }}>
            A platform for students, instructors, and admins to connect, learn, and grow.
          </Typography>

          <Button
            variant="contained"
            sx={{
              m: 1,
              backgroundColor: "#1976d2",
              "&:hover": { backgroundColor: "#1565c0" },
            }}
            onClick={() => navigate("/login")}
          >
            Login
          </Button>

          <Button
            variant="outlined"
            sx={{
              m: 1,
              color: "#1976d2",
              borderColor: "#1976d2",
              "&:hover": {
                borderColor: "#1565c0",
                color: "#1565c0",
              },
            }}
            onClick={() => navigate("/register")}
          >
            Register
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

export default Home;
