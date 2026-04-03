const enrollmentService = require('../services/enrollment.service');
const catchAsync = require('../utils/catchAsync');
const pick = require('../utils/pick');

const getEnrollments = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['courseId', 'userId', 'status']);
    const options = pick(req.query, ['sortBy', 'limit', 'page']);

    const result = await enrollmentService.getEnrollments(filter, options);

    res.status(200).json({
        success: true,
        data: result,
    });
});

const getMyEnrollments = catchAsync(async (req, res) => {
    const options = pick(req.query, ['sortBy', 'limit', 'page']);

    const result = await enrollmentService.getEnrollmentsByUser(req.user._id, options);

    res.status(200).json({
        success: true,
        data: result,
    });
});

const getEnrollmentsByCourse = catchAsync(async (req, res) => {
    const options = pick(req.query, ['sortBy', 'limit', 'page']);

    const result = await enrollmentService.getEnrollmentsByCourse(
        req.params.courseId,
        options
    );

    res.status(200).json({
        success: true,
        data: result,
    });
});

const getEnrollment = catchAsync(async (req, res) => {
    const enrollment = await enrollmentService.getEnrollment(req.params.enrollmentId);

    res.status(200).json({
        success: true,
        data: enrollment,
    });
});

const enroll = catchAsync(async (req, res) => {
    const result = await enrollmentService.enroll(req.body.courseId, req.user._id);

    if (result.requiresApproval) {
        return res.status(202).json({
            success: true,
            message: result.message,
        });
    }

    res.status(201).json({
        success: true,
        message: 'Đăng ký khóa học thành công',
        data: result.enrollment,
    });
});

const addEnrollmentByAdmin = catchAsync(async (req, res) => {
    const enrollment = await enrollmentService.addEnrollmentByAdmin(
        req.body.courseId,
        req.body.userId,
        req.user._id
    );

    res.status(201).json({
        success: true,
        message: 'Thêm học viên vào khóa học thành công',
        data: enrollment,
    });
});

const removeEnrollment = catchAsync(async (req, res) => {
    await enrollmentService.removeEnrollment(req.params.enrollmentId);

    res.status(200).json({
        success: true,
        message: 'Đã xóa học viên khỏi khóa học',
    });
});

const getEnrollmentRequests = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['courseId', 'userId', 'status']);
    const options = pick(req.query, ['sortBy', 'limit', 'page']);

    const result = await enrollmentService.getEnrollmentRequests(filter, options);

    res.status(200).json({
        success: true,
        data: result,
    });
});

const getEnrollmentRequest = catchAsync(async (req, res) => {
    const request = await enrollmentService.getEnrollmentRequest(req.params.requestId);

    res.status(200).json({
        success: true,
        data: request,
    });
});

const approveRequest = catchAsync(async (req, res) => {
    const enrollment = await enrollmentService.approveRequest(
        req.params.requestId,
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: 'Đã duyệt yêu cầu đăng ký',
        data: enrollment,
    });
});

const rejectRequest = catchAsync(async (req, res) => {
    await enrollmentService.rejectRequest(
        req.params.requestId,
        req.user._id,
        req.body.note
    );

    res.status(200).json({
        success: true,
        message: 'Đã từ chối yêu cầu đăng ký',
    });
});

module.exports = {
    getEnrollments,
    getMyEnrollments,
    getEnrollmentsByCourse,
    getEnrollment,
    enroll,
    addEnrollmentByAdmin,
    removeEnrollment,
    getEnrollmentRequests,
    getEnrollmentRequest,
    approveRequest,
    rejectRequest,
};