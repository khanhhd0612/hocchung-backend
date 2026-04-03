const express = require('express');
const router = express.Router();
const sectionController = require('../../controllers/section.controller');
const sectionValidation = require('../../validations/section.validation');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');

//Section

// Lấy nội dung toàn bộ khoá học dạng cây public với khoá open
router.get('/courses/:courseId', auth('getCourseContent'), validate(sectionValidation.getCourseContent), sectionController.getCourseContent);

// Lấy danh sách chương của khoá học
router.get('/courses/:courseId/sections', auth('getCourseContent'), validate(sectionValidation.getSectionsByCourse), sectionController.getSectionsByCourse);

// Reorder chương (instructor + admin)
router.patch('/courses/:courseId/sections/reorder', auth('manageSections'), validate(sectionValidation.reorderSections), sectionController.reorderSections);

// Tạo chương mới
router.post('/sections', auth('manageSections'), validate(sectionValidation.createSection), sectionController.createSection);

// Lấy chi tiết 1 chương
router.get('/sections/:sectionId', auth('getCourseContent'), validate(sectionValidation.getSection), sectionController.getSection);

// Cập nhật chương (instructor + admin)
router.patch('/sections/:sectionId', auth('manageSections'), validate(sectionValidation.updateSection), sectionController.updateSection);

// Xoá chương (instructor + admin)
router.delete('/sections/:sectionId', auth('manageSections'), validate(sectionValidation.deleteSection), sectionController.deleteSection);

//Lesson

// Lấy danh sách bài học của chương
router.get('/sections/:sectionId/lessons', auth('getCourseContent'), validate(sectionValidation.getLessonsBySection), sectionController.getLessonsBySection);

// Reorder bài học trong chương (instructor + admin)
router.patch('/sections/:sectionId/lessons/reorder', auth('manageSections'), validate(sectionValidation.reorderLessons), sectionController.reorderLessons);

// Tạo bài học mới (instructor + admin)
router.post('/lessons', auth('manageSections'), validate(sectionValidation.createLesson), sectionController.createLesson);

// Lấy chi tiết 1 bài học
router.get('/lessons/:lessonId', auth('getCourseContent'), validate(sectionValidation.getLesson), sectionController.getLesson);

// Cập nhật bài học (instructor + admin)
router.patch('/lessons/:lessonId', auth('manageSections'), validate(sectionValidation.updateLesson), sectionController.updateLesson);

// Xoá bài học (instructor + admin)
router.delete('/lessons/:lessonId', auth('manageSections'), validate(sectionValidation.deleteLesson), sectionController.deleteLesson);

module.exports = router;