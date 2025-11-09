import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/apiClient";
import { Container, Typography } from "@mui/material";

function CourseDetails() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const fetchCourse = async () => {
      const res = await api.get(`/courses/${id}`);
      setCourse(res.data);
    };
    fetchCourse();
  }, [id]);

  if (!course) return <p>Loading...</p>;

  return (
    <Container sx={{ mt: 5 }}>
      <Typography variant="h4">{course.title}</Typography>
      <Typography variant="body1" sx={{ mt: 2 }}>
        {course.description}
      </Typography>
      <Typography variant="caption" sx={{ mt: 1 }}>
        Category: {course.category}
      </Typography>
    </Container>
  );
}

export default CourseDetails;
