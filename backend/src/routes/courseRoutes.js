import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  createCourse,
  getCourses,
  getCourseById,
  updateCourse,
  deleteCourse,
} from "../controllers/courseController.js";

const router = express.Router();

router.route("/")
  .get(protect, getCourses)          // Get all courses
  .post(protect, createCourse);      // Create new course

router.route("/:id")
  .get(protect, getCourseById)       // Get single course
  .put(protect, updateCourse)        // Update course
  .delete(protect, deleteCourse);    // Delete course

export default router;
