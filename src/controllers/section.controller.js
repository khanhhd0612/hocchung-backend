const sectionService = require('../services/section.service');
const catchAsync = require('../utils/catchAsync');

function getYoutubeId(url) {
    const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

    const match = url.match(regex);
    return match ? match[1] : null;
}
//Section

const getSectionsByCourse = catchAsync(async (req, res) => {
    const sections = await sectionService.getSectionsByCourse(req.params.courseId);

    res.status(200).json({
        success: true,
        data: sections,
    });
});

const getSection = catchAsync(async (req, res) => {
    const section = await sectionService.getSection(req.params.sectionId);

    res.status(200).json({
        success: true,
        data: section,
    });
});

const getCourseContent = catchAsync(async (req, res) => {
    const content = await sectionService.getCourseContent(req.params.courseId);

    res.status(200).json({
        success: true,
        data: content,
    });
});

const createSection = catchAsync(async (req, res) => {
    const section = await sectionService.createSection(req.body);

    res.status(201).json({
        success: true,
        message: 'Tạo chương học thành công',
        data: section,
    });
});

const updateSection = catchAsync(async (req, res) => {
    const section = await sectionService.updateSection(req.params.sectionId, req.body);

    res.status(200).json({
        success: true,
        message: 'Cập nhật chương học thành công',
        data: section,
    });
});

const deleteSection = catchAsync(async (req, res) => {
    await sectionService.deleteSection(req.params.sectionId);

    res.status(200).json({
        success: true,
        message: 'Đã xoá chương học thành công',
    });
});

const reorderSections = catchAsync(async (req, res) => {
    await sectionService.reorderSections(req.params.courseId, req.body.orders);

    res.status(200).json({
        success: true,
        message: 'Cập nhật thứ tự chương học thành công',
    });
});

//Lesson

const getLessonsBySection = catchAsync(async (req, res) => {
    const lessons = await sectionService.getLessonsBySection(req.params.sectionId);

    res.status(200).json({
        success: true,
        data: lessons,
    });
});

const getLesson = catchAsync(async (req, res) => {
    const lesson = await sectionService.getLesson(req.params.lessonId);

    res.status(200).json({
        success: true,
        data: lesson,
    });
});

const createLesson = catchAsync(async (req, res) => {
    if (req.body.type === "video") {
        const { contentUrl } = req.body;

        const videoId = getYoutubeId(contentUrl);

        if (!videoId) {
            throw new ApiError(400, 'Link YouTube không hợp lệ');
        }

        req.body.contentUrl = videoId;
    }

    const lesson = await sectionService.createLesson(req.body);

    res.status(201).json({
        success: true,
        message: 'Tạo bài học thành công',
        data: lesson,
    });
});

const updateLesson = catchAsync(async (req, res) => {
    const lesson = await sectionService.updateLesson(req.params.lessonId, req.body);

    res.status(200).json({
        success: true,
        message: 'Cập nhật bài học thành công',
        data: lesson,
    });
});

const deleteLesson = catchAsync(async (req, res) => {
    await sectionService.deleteLesson(req.params.lessonId);

    res.status(200).json({
        success: true,
        message: 'Đã xoá bài học thành công',
    });
});

const reorderLessons = catchAsync(async (req, res) => {
    await sectionService.reorderLessons(req.params.sectionId, req.body.orders);

    res.status(200).json({
        success: true,
        message: 'Cập nhật thứ tự bài học thành công',
    });
});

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