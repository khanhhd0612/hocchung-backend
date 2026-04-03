const Course = require('../models/courses.model');
const ApiError = require('../utils/ApiError');
const Section = require('../models/section.model');
const Lesson = require('../models/lesson.model');

const getCourseById = async (courseId) => {
    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, 'Không tìm thấy khóa học');
    return course;
};

const getCourses = async (filter, options = {}) => {
    return Course.paginate(filter, {
        page: options.page || 1,
        limit: options.limit || 10,
        sortBy: options.sortBy || 'createdAt:desc',
        populate: [
            { path: 'instructorId', select: 'name email' },
            { path: 'createdBy', select: 'name email' },
        ],
    });
};

const getCourse = async (courseId) => {
    return getCourseById(courseId);
};

const getCoursesByInstructor = async (instructorId, options = {}) => {
    return Course.paginate(
        { instructorId, status: 'active' },
        {
            page: options.page || 1,
            limit: options.limit || 10,
            sortBy: options.sortBy || 'createdAt:desc',
            populate: { path: 'instructorId', select: 'name email' },
        }
    );
};

const getPublicCourses = async (filter = {}, options = {}) => {
    const publicFilter = {
        ...filter,
        accessType: 'open',
        status: 'active',
    };

    return Course.paginate(publicFilter, {
        page: options.page || 1,
        limit: options.limit || 10,
        sortBy: options.sortBy || 'createdAt:desc',
        populate: [
            { path: 'instructorId', select: 'name email' },
            { path: 'categoryId', select: 'name' }
        ],
    });
};

const checkCourseAccess = async (courseId, userId, enrollmentService) => {
    const course = await getCourseById(courseId);

    if (course.accessType === 'open') {
        return { hasAccess: true, reason: null };
    }

    const enrollment = await enrollmentService.findEnrollment(courseId, userId);

    if (!enrollment) {
        return { hasAccess: false, reason: 'Bạn chưa đăng ký khóa học này' };
    }

    if (enrollment.status === 'pending') {
        return { hasAccess: false, reason: 'Đăng ký của bạn đang chờ được duyệt' };
    }

    return { hasAccess: true, reason: null };
};

const createCourse = async (data, createdBy) => {
    return Course.create({ ...data, createdBy });
};

const updateCourse = async (courseId, updateData) => {
    const course = await getCourseById(courseId);

    Object.assign(course, updateData);
    await course.save();
    return course;
};

const updateCourseStatus = async (courseId, status) => {
    const course = await getCourseById(courseId);

    course.status = status;
    await course.save();
    return course;
};

const deleteCourse = async (courseId) => {
    const course = await getCourseById(courseId);

    course.status = 'inactive';
    await course.save();
    return course;
};

const hardDeleteCourse = async (courseId) => {
    const course = await getCourseById(courseId);

    await course.deleteOne();
    return course;
};

const formatDuration = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h === 0) return `${m}p`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}p`;
};

const getCourseDetail = async (courseId) => {
    const course = await Course.findById(courseId)
        .populate('instructorId', 'name profileImage')
        .populate('categoryId', 'name slug')
        .lean();

    if (!course) throw new ApiError(404, 'Không tìm thấy khóa học');
    if (course.status !== 'active') throw new ApiError(400, 'Khóa học không khả dụng');

    const [sections, lessons] = await Promise.all([
        Section.find({ courseId, isActive: true }).sort({ order: 1 }).lean(),
        Lesson.find({ courseId, isActive: true }).sort({ order: 1 })
            .select('sectionId title type duration isPreview order')
            .lean(),
    ]);

    const totalDuration = lessons.reduce((sum, l) => sum + (l.duration || 0), 0);

    const content = sections.map((section) => ({
        ...section,
        lessons: lessons.filter(
            (l) => l.sectionId.toString() === section._id.toString()
        ),
    }));

    return {
        _id: course._id,
        title: course.title,
        description: course.description,
        price: course.price,
        originalPrice: course.originalPrice,
        coursesImage: course.coursesImage,
        level: course.level,
        accessType: course.accessType,
        totalStudents: course.totalStudents,
        objectives: course.objectives,
        category: course.categoryId,
        instructor: course.instructorId,
        stats: {
            totalSections: sections.length,
            totalLessons: lessons.length,
            totalDuration,
            totalDurationFormatted: formatDuration(totalDuration),
            previewLessons: lessons.filter((l) => l.isPreview).length,
        },
    };
};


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