const Section = require('../models/section.model');
const Lesson = require('../models/lesson.model');
const Course = require('../models/courses.model');
const ApiError = require('../utils/ApiError');

const getSectionById = async (sectionId) => {
    const section = await Section.findById(sectionId);
    if (!section) throw new ApiError(404, 'Không tìm thấy chương học');
    return section;
};

const getLessonById = async (lessonId) => {
    const lesson = await Lesson.findById(lessonId);
    if (!lesson) throw new ApiError(404, 'Không tìm thấy bài học');
    return lesson;
};

// Section

const getSectionsByCourse = async (courseId) => {
    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, 'Không tìm thấy khóa học');

    return Section.find({ courseId, isActive: true }).sort({ order: 1 });
};

const getSection = async (sectionId) => {
    return getSectionById(sectionId);
};

// Lấy toàn bộ nội dung khoá học dạng cây: sections kèm lessons
const getCourseContent = async (courseId) => {
    const course = await Course.findById(courseId);
    if (!course) throw new ApiError(404, 'Không tìm thấy khóa học');

    const [sections, lessons] = await Promise.all([
        Section.find({ courseId, isActive: true }).sort({ order: 1 }).lean(),
        Lesson.find({ courseId, isActive: true }).sort({ order: 1 }).lean(),
    ]);

    return sections.map((section) => ({
        ...section,
        lessons: lessons.filter(
            (lesson) => lesson.sectionId.toString() === section._id.toString()
        ),
    }));
};

const createSection = async (data) => {
    const course = await Course.findById(data.courseId);
    if (!course) throw new ApiError(404, 'Không tìm thấy khóa học');

    return Section.create(data);
};

const updateSection = async (sectionId, updateData) => {
    const section = await getSectionById(sectionId);

    Object.assign(section, updateData);
    await section.save();
    return section;
};

const deleteSection = async (sectionId) => {
    const section = await getSectionById(sectionId);

    const hasLessons = await Lesson.exists({ sectionId, isActive: true });
    if (hasLessons) {
        throw new ApiError(400, 'Không thể xoá chương đang có bài học');
    }

    section.isActive = false;
    await section.save();
    return section;
};

const reorderSections = async (courseId, orders) => {
    const ops = orders.map(({ id, order }) => ({
        updateOne: {
            filter: { _id: id, courseId },
            update: { $set: { order } },
        },
    }));

    await Section.bulkWrite(ops);
};

// Lesson

const getLessonsBySection = async (sectionId) => {
    await getSectionById(sectionId);

    return Lesson.find({ sectionId, isActive: true }).sort({ order: 1 });
};

const getLesson = async (lessonId) => {
    return getLessonById(lessonId);
};

const createLesson = async (data) => {
    const section = await getSectionById(data.sectionId);

    return Lesson.create({ ...data, courseId: section.courseId });
};

const updateLesson = async (lessonId, updateData) => {
    const lesson = await getLessonById(lessonId);

    Object.assign(lesson, updateData);
    await lesson.save();
    return lesson;
};

const deleteLesson = async (lessonId) => {
    const lesson = await getLessonById(lessonId);

    lesson.isActive = false;
    await lesson.save();
    return lesson;
};

const reorderLessons = async (sectionId, orders) => {
    const ops = orders.map(({ id, order }) => ({
        updateOne: {
            filter: { _id: id, sectionId },
            update: { $set: { order } },
        },
    }));

    await Lesson.bulkWrite(ops);
};

module.exports = {
    getSectionsByCourse,
    getSection,
    getCourseContent,
    createSection,
    updateSection,
    deleteSection,
    reorderSections,
    getLessonsBySection,
    getLesson,
    createLesson,
    updateLesson,
    deleteLesson,
    reorderLessons,
};