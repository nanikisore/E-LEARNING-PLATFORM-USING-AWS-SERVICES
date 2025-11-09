import { Box, Button, TextField } from "@mui/material";

function CourseForm({ formData, setFormData, handleSubmit, isEditing }) {
  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
      <TextField
        fullWidth
        label="Course Title"
        name="title"
        margin="normal"
        value={formData.title}
        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        required
      />
      <TextField
        fullWidth
        label="Description"
        name="description"
        multiline
        rows={3}
        margin="normal"
        value={formData.description}
        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
      />
      <TextField
        fullWidth
        label="Category"
        name="category"
        margin="normal"
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
      />

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{ mt: 2 }}
      >
        {isEditing ? "Update Course" : "Create Course"}
      </Button>
    </Box>
  );
}

export default CourseForm;
