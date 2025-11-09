import { Card, CardContent, Typography, CardActions, Button } from "@mui/material";

function CourseCard({ course, onEdit, onDelete }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h5">{course.title}</Typography>
        <Typography variant="body2" sx={{ mb: 1 }}>{course.description}</Typography>
        <Typography variant="caption">Category: {course.category}</Typography>
      </CardContent>
      <CardActions>
        {onEdit && <Button size="small" onClick={() => onEdit(course)}>Edit</Button>}
        {onDelete && <Button size="small" color="error" onClick={() => onDelete(course._id)}>Delete</Button>}
      </CardActions>
    </Card>
  );
}

export default CourseCard;
