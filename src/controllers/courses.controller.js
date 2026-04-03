const courseService = require('../services/courses.service');
const catchAsync = require('../utils/catchAsync');
const pick = require('../utils/pick');

const getCourses = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['instructorId', 'categoryId', 'status', 'accessType', 'level']);
    const options = pick(req.query, ['sortBy', 'limit', 'page']);

    const result = await courseService.getCourses(filter, options);

    res.status(200).json({
        success: true,
        data: result,
    });
});

const getCourse = catchAsync(async (req, res) => {
    const course = await courseService.getCourse(req.params.courseId);

    res.status(200).json({
        success: true,
        data: course,
    });
});

const getCoursesByInstructor = catchAsync(async (req, res) => {
    const options = pick(req.query, ['sortBy', 'limit', 'page']);
    const courses = await courseService.getCoursesByInstructor(
        req.params.instructorId,
        options
    );

    res.status(200).json({
        success: true,
        data: courses,
    });
});

const getPublicCourses = catchAsync(async (req, res) => {
    const filter = pick(req.query, ['level', 'categoryId']);
    const options = pick(req.query, ['sortBy', 'limit', 'page']);

    const result = await courseService.getPublicCourses(filter, options);

    res.status(200).json({
        success: true,
        data: result,
    });
});

const checkCourseAccess = catchAsync(async (req, res) => {
    const enrollmentService = require('../services/enrollment.service');
    const result = await courseService.checkCourseAccess(
        req.params.courseId,
        req.user._id,
        enrollmentService
    );

    res.status(200).json({
        success: true,
        data: result,
    });
});

const createCourse = catchAsync(async (req, res) => {
    if (req.file) {
        req.body.coursesImage = req.file.path;
    }

    const course = await courseService.createCourse(req.body, req.user._id);

    res.status(201).json({
        success: true,
        message: 'Tạo khóa học thành công',
        data: course,
    });
});

const updateCourse = catchAsync(async (req, res) => {
    if (req.file) {
        req.body.coursesImage = req.file.path;
    }

    const course = await courseService.updateCourse(req.params.courseId, req.body);

    res.status(200).json({
        success: true,
        message: 'Cập nhật khóa học thành công',
        data: course,
    });
});

const updateCourseStatus = catchAsync(async (req, res) => {
    const course = await courseService.updateCourseStatus(
        req.params.courseId,
        req.body.status
    );

    res.status(200).json({
        success: true,
        message: 'Cập nhật trạng thái thành công',
        data: { status: course.status },
    });
});

const deleteCourse = catchAsync(async (req, res) => {
    await courseService.deleteCourse(req.params.courseId);

    res.status(200).json({
        success: true,
        message: 'Đã ẩn khóa học thành công',
    });
});

const hardDeleteCourse = catchAsync(async (req, res) => {
    await courseService.hardDeleteCourse(req.params.courseId);

    res.status(200).json({
        success: true,
        message: 'Đã xoá khóa học khỏi hệ thống',
    });
});

const getCourseDetail = catchAsync(async (req, res) => {
    const course = await courseService.getCourseDetail(req.params.courseId);

    res.status(200).json({
        success: true,
        data: course,
    });
});

module.exports = {
    getCourses,
    getCourse,
    getCoursesByInstructor,
    getPublicCourses,
    checkCourseAccess,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    hardDeleteCourse,
    getCourseDetail
};