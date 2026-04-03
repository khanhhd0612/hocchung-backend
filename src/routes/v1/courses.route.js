const express = require('express');
const router = express.Router();
const courseController = require('../../controllers/courses.controller');
const courseValidation = require('../../validations/courses.validation');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');
const { uploadSingle } = require('../../middlewares/upload');
const parseNestedFields = require('../../middlewares/parseNestedFields');

router.get('/public', validate(courseValidation.getPublicCourses), courseController.getPublicCourses);

router.get('/instructor/:instructorId', validate(courseValidation.getCoursesByInstructor), courseController.getCoursesByInstructor);

router.get('/:courseId/access', auth('checkCourseAccess'), validate(courseValidation.checkCourseAccess), courseController.checkCourseAccess);

router.get('/:courseId', validate(courseValidation.getCourse), courseController.getCourse);

router.get('/', auth('getCourses'), validate(courseValidation.getCourses), courseController.getCourses);

router.post('/', auth('manageCourses'), uploadSingle('coursesImage'), parseNestedFields, validate(courseValidation.createCourse), courseController.createCourse);

router.patch('/:courseId', auth('manageCourses'), uploadSingle('coursesImage'), validate(courseValidation.updateCourse), courseController.updateCourse);

router.patch('/:courseId/status', auth('manageCourseStatus'), validate(courseValidation.updateCourseStatus), courseController.updateCourseStatus);

router.delete('/:courseId', auth('manageCourses'), validate(courseValidation.deleteCourse), courseController.deleteCourse);

router.delete('/:courseId/hard', auth('hardDeleteCourse'), validate(courseValidation.hardDeleteCourse), courseController.hardDeleteCourse);

router.get('/:courseId/detail', validate(courseValidation.getCourse), courseController.getCourseDetail);

module.exports = router;