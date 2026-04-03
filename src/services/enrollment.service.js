const Enrollment = require('../models/enrollment.model');
const EnrollmentRequest = require('../models/enrollmentRequest.model');
const Course = require('../models/courses.model');
const ApiError = require('../utils/ApiError');

// ─── Private helpers ──────────────────────────────────────────────────────────

const getEnrollmentById = async (enrollmentId) => {
    const enrollment = await Enrollment.findById(enrollmentId);
    if (!enrollment) throw new ApiError(404, 'Không tìm thấy enrollment');
    return enrollment;
};

const getRequestById = async (requestId) => {
    const request = await EnrollmentRequest.findById(requestId);
    if (!request) throw new ApiError(404, 'Không tìm thấy yêu cầu đăng ký');
    return request;
};

// ─── Dùng cho checkCourseAccess ở courses.service ────────────────────────────

const findEnrollment = async (courseId, userId) => {
    return Enrollment.findOne({ courseId, userId });
};

// ─── Query enrollment ─────────────────────────────────────────────────────────

const getEnrollments = async (filter, options = {}) => {
    return Enrollment.paginate(filter, {
        page: options.page || 1,
        limit: options.limit || 10,
        sortBy: options.sortBy || 'enrolledAt:desc',
        populate: [
            { path: 'userId', select: 'name email' },
            { path: 'courseId', select: 'title accessType' },
            { path: 'addedBy', select: 'name email' },
        ],
    });
};

const getEnrollmentsByUser = async (userId, options = {}) => {
    return Enrollment.paginate(
        { userId, status: 'active' },
        {
            page: options.page || 1,
            limit: options.limit || 10,
            sortBy: options.sortBy || 'enrolledAt:desc',
            populate: { path: 'courseId', select: 'title level accessType coursesImage' },
        }
    );
};

const getEnrollmentsByCourse = async (courseId, options = {}) => {
    return Enrollment.paginate(
        { courseId },
        {
            page: options.page || 1,
            limit: options.limit || 10,
            sortBy: options.sortBy || 'enrolledAt:desc',
            populate: { path: 'userId', select: 'name email' },
        }
    );
};

const getEnrollment = async (enrollmentId) => {
    return getEnrollmentById(enrollmentId);
};

const enroll = async (courseId, userId) => {
    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, 'Không tìm thấy khóa học');
    if (course.status !== 'active') throw new ApiError(400, 'Khóa học không khả dụng');

    const existing = await Enrollment.findOne({ courseId, userId });
    if (existing) throw new ApiError(400, 'Bạn đã đăng ký khóa học này rồi');

    if (course.accessType === 'invite_only') {
        throw new ApiError(403, 'Khóa học này chỉ dành cho học viên được mời');
    }

    if (course.accessType === 'approval_required') {
        const pendingRequest = await EnrollmentRequest.findOne({
            courseId,
            userId,
            status: 'pending',
        });
        if (pendingRequest) {
            throw new ApiError(400, 'Bạn đã gửi yêu cầu đăng ký, vui lòng chờ duyệt');
        }

        await EnrollmentRequest.create({ courseId, userId });

        return { requiresApproval: true, message: 'Yêu cầu đăng ký đã được gửi, vui lòng chờ duyệt' };
    }

    const enrollment = await Enrollment.create({
        courseId,
        userId,
        status: 'active',
        enrolledAt: new Date(),
    });

    return { requiresApproval: false, enrollment };
};

const addEnrollmentByAdmin = async (courseId, userId, adminId) => {
    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, 'Không tìm thấy khóa học');

    const existing = await Enrollment.findOne({ courseId, userId });
    if (existing) throw new ApiError(400, 'Học viên đã được đăng ký khóa học này rồi');

    return Enrollment.create({
        courseId,
        userId,
        status: 'active',
        addedBy: adminId,
        enrolledAt: new Date(),
    });
};

const removeEnrollment = async (enrollmentId) => {
    const enrollment = await getEnrollmentById(enrollmentId);
    await enrollment.deleteOne();
    return enrollment;
};

// ─── Query enrollment request ─────────────────────────────────────────────────

const getEnrollmentRequests = async (filter, options = {}) => {
    return EnrollmentRequest.paginate(filter, {
        page: options.page || 1,
        limit: options.limit || 10,
        sortBy: options.sortBy || 'requestedAt:desc',
        populate: [
            { path: 'userId', select: 'name email' },
            { path: 'courseId', select: 'title' },
            { path: 'reviewedBy', select: 'name email' },
        ],
    });
};

const getEnrollmentRequest = async (requestId) => {
    return getRequestById(requestId);
};

// ─── Mutation enrollment request ──────────────────────────────────────────────

const approveRequest = async (requestId, reviewerId) => {
    const request = await getRequestById(requestId);

    if (request.status !== 'pending') {
        throw new ApiError(400, 'Yêu cầu này đã được xử lý');
    }

    const existing = await Enrollment.findOne({
        courseId: request.courseId,
        userId: request.userId,
    });
    if (existing) throw new ApiError(400, 'Học viên đã được đăng ký khóa học này rồi');

    const [enrollment] = await Promise.all([
        Enrollment.create({
            courseId: request.courseId,
            userId: request.userId,
            status: 'active',
            approvedAt: new Date(),
            enrolledAt: new Date(),
        }),
        request.updateOne({
            status: 'approved',
            reviewedBy: reviewerId,
            reviewedAt: new Date(),
        }),
    ]);

    return enrollment;
};

const rejectRequest = async (requestId, reviewerId, note = '') => {
    const request = await getRequestById(requestId);

    if (request.status !== 'pending') {
        throw new ApiError(400, 'Yêu cầu này đã được xử lý');
    }

    await request.updateOne({
        status: 'rejected',
        reviewedBy: reviewerId,
        reviewedAt: new Date(),
        note,
    });

    return request;
};

module.exports = {
    findEnrollment,
    getEnrollments,
    getEnrollmentsByUser,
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