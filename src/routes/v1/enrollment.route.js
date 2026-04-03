const express = require('express');
const router = express.Router();
const enrollmentController = require('../../controllers/enrollment.controller');
const enrollmentValidation = require('../../validations/enrollment.validation');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');

// Học viên xem khoá học mình đã đăng ký
router.get('/me',auth('getEnrollments'),validate(enrollmentValidation.getMyEnrollments),enrollmentController.getMyEnrollments);

// Lấy danh sách học viên theo khoá học
router.get('/course/:courseId',auth('manageEnrollments'),validate(enrollmentValidation.getEnrollmentsByCourse),enrollmentController.getEnrollmentsByCourse);

// Lấy toàn bộ enrollments
router.get('/',auth('manageEnrollments'),validate(enrollmentValidation.getEnrollments),enrollmentController.getEnrollments);

// Lấy chi tiết 1 enrollment
router.get('/:enrollmentId',auth('manageEnrollments'),validate(enrollmentValidation.getEnrollment),enrollmentController.getEnrollment);

// Học viên tự đăng ký — tự xử lý open / approval_required / invite_only
router.post('/',auth('enroll'),validate(enrollmentValidation.enroll),enrollmentController.enroll);

// Admin thêm học viên thủ công (instructor + admin)
router.post('/admin/add',auth('manageEnrollments'),validate(enrollmentValidation.addEnrollmentByAdmin),enrollmentController.addEnrollmentByAdmin);

// Admin xoá học viên khỏi khoá học (instructor + admin)
router.delete('/:enrollmentId',auth('manageEnrollments'),validate(enrollmentValidation.removeEnrollment),enrollmentController.removeEnrollment);

// Lấy danh sách yêu cầu đăng ký (instructor + admin)
router.get('/requests',auth('manageEnrollments'),validate(enrollmentValidation.getEnrollmentRequests),enrollmentController.getEnrollmentRequests);

// Lấy chi tiết 1 yêu cầu (instructor + admin)
router.get('/requests/:requestId',auth('manageEnrollments'),validate(enrollmentValidation.getEnrollmentRequest),enrollmentController.getEnrollmentRequest);

// Duyệt yêu cầu (instructor + admin)
router.patch('/requests/:requestId/approve',auth('manageEnrollments'),validate(enrollmentValidation.approveRequest),enrollmentController.approveRequest);

// Từ chối yêu cầu (instructor + admin)
router.patch('/requests/:requestId/reject',auth('manageEnrollments'),validate(enrollmentValidation.rejectRequest),enrollmentController.rejectRequest);

module.exports = router;