import { useEffect, useState } from "react";
import api from "../../api/apiClient";
import {
  Box,
  Container,
  Typography,
  Alert,
  Grid,
  CircularProgress,
} from "@mui/material";
import CourseCard from "../../components/CourseCard";

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCourses = async () => {
    try {
      const res = await api.get("/courses");
      setCourses(res.data);
    } catch (err) {
      console.error(err);
      setError("❌ Failed to fetch courses. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await api.delete(`/courses/${id}`);
        fetchCourses();
      } catch (err) {
        console.error(err);
        alert("Failed to delete course");
      }
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #e0f7fa, #ffffff)", // 🌈 same gradient as others
        overflowX: "hidden",
        py: 4,
      }}
    >
      <Container maxWidth="md">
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
            📚 All Courses
          </Typography>

          <Typography
            variant="body1"
            sx={{ textAlign: "center", mb: 3, color: "#424242" }}
          >
            Browse and manage all available courses in the LMS system.
          </Typography>

          {loading ? (
            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
              <CircularProgress />
            </Box>
          ) : error ? (
            <Alert severity="error">{error}</Alert>
          ) : courses.length === 0 ? (
            <Alert severity="info">No courses available yet.</Alert>
          ) : (
            <Grid container spacing={2}>
              {courses.map((course) => (
                <Grid item xs={12} sm={6} key={course._id}>
                  <CourseCard
                    course={course}
                    onDelete={handleDelete}
                  />
                </Grid>
              ))}
            </Grid>
          )}
        </Box>
      </Container>
    </Box>
  );
}

export default CourseList;
