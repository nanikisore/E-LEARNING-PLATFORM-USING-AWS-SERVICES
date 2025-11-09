import { useState } from "react";
import api from "../../api/apiClient";
import CourseForm from "../../components/CourseForm";
import {
  Box,
  Container,
  Typography,
  Alert,
} from "@mui/material";

function AddCourse() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await api.post("/courses", formData);
      setSuccess("✅ Course created successfully!");
      setFormData({ title: "", description: "", category: "" });
    } catch (err) {
      console.error(err);
      setError("❌ Failed to create course. Please try again.");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)", // 🌈 same background as Home/Login
        overflowX: "hidden",
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Box
          sx={{
            p: 5,
            borderRadius: 3,
            boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            background: "#fff",
          }}
        >
          <Typography
            variant="h4"
            gutterBottom
            sx={{
              textAlign: "center",
              color: "#1565c0",
              fontWeight: "bold",
            }}
          >
            🎓 Create New Course
          </Typography>

          <Typography
            variant="body1"
            sx={{ textAlign: "center", mb: 3, color: "#424242" }}
          >
            Fill out the details below to add a new course to the system.
          </Typography>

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

          {/* Reusable course form */}
          <CourseForm
            formData={formData}
            setFormData={setFormData}
            handleSubmit={handleSubmit}
          />
        </Box>
      </Container>
    </Box>
  );
}

export default AddCourse;
