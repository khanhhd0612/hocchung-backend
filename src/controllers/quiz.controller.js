const quizService = require('../services/quiz.service');
const catchAsync = require('../utils/catchAsync');
const pick = require('../utils/pick');

const getQuizByLesson = catchAsync(async (req, res) => {
    const quiz = await quizService.getQuizByLesson(req.params.lessonId);

    res.status(200).json({
        success: true,
        data: quiz,
    });
});

const getQuiz = catchAsync(async (req, res) => {
    const quiz = await quizService.getQuiz(req.params.quizId);

    res.status(200).json({
        success: true,
        data: quiz,
    });
});

// Học viên lấy quiz để làm bài — đáp án đúng bị ẩn
const getQuizWithQuestions = catchAsync(async (req, res) => {
    const result = await quizService.getQuizWithQuestions(req.params.quizId);

    res.status(200).json({
        success: true,
        data: result,
    });
});

// Instructor/admin lấy quiz kèm đáp án để quản lý
const getQuizWithAnswers = catchAsync(async (req, res) => {
    const result = await quizService.getQuizWithAnswers(req.params.quizId);

    res.status(200).json({
        success: true,
        data: result,
    });
});

const createQuiz = catchAsync(async (req, res) => {
    const quiz = await quizService.createQuiz(req.body);

    res.status(201).json({
        success: true,
        message: 'Tạo quiz thành công',
        data: quiz,
    });
});

const updateQuiz = catchAsync(async (req, res) => {
    const quiz = await quizService.updateQuiz(req.params.quizId, req.body);

    res.status(200).json({
        success: true,
        message: 'Cập nhật quiz thành công',
        data: quiz,
    });
});

const deleteQuiz = catchAsync(async (req, res) => {
    await quizService.deleteQuiz(req.params.quizId);

    res.status(200).json({
        success: true,
        message: 'Đã xoá quiz thành công',
    });
});

const getQuestions = catchAsync(async (req, res) => {
    const questions = await quizService.getQuestions(req.params.quizId);

    res.status(200).json({
        success: true,
        data: questions,
    });
});

const getQuestion = catchAsync(async (req, res) => {
    const question = await quizService.getQuestion(req.params.questionId);

    res.status(200).json({
        success: true,
        data: question,
    });
});

const createQuestion = catchAsync(async (req, res) => {
    const question = await quizService.createQuestion(req.body);

    res.status(201).json({
        success: true,
        message: 'Tạo câu hỏi thành công',
        data: question,
    });
});

const updateQuestion = catchAsync(async (req, res) => {
    const question = await quizService.updateQuestion(req.params.questionId, req.body);

    res.status(200).json({
        success: true,
        message: 'Cập nhật câu hỏi thành công',
        data: question,
    });
});

const deleteQuestion = catchAsync(async (req, res) => {
    await quizService.deleteQuestion(req.params.questionId);

    res.status(200).json({
        success: true,
        message: 'Đã xoá câu hỏi thành công',
    });
});

const reorderQuestions = catchAsync(async (req, res) => {
    await quizService.reorderQuestions(req.params.quizId, req.body.orders);

    res.status(200).json({
        success: true,
        message: 'Cập nhật thứ tự câu hỏi thành công',
    });
});

const submitQuiz = catchAsync(async (req, res) => {
    const attempt = await quizService.submitQuiz(
        req.params.quizId,
        req.user._id,
        req.body.answers
    );

    res.status(201).json({
        success: true,
        message: attempt.passed ? 'Chúc mừng bạn đã đạt!' : 'Bạn chưa đạt, hãy thử lại',
        data: attempt,
    });
});

const getMyAttempts = catchAsync(async (req, res) => {
    const options = pick(req.query, ['page', 'limit']);
    const result = await quizService.getMyAttempts(
        req.params.quizId,
        req.user._id,
        options
    );

    res.status(200).json({
        success: true,
        data: result,
    });
});

const getAttemptsByCourse = catchAsync(async (req, res) => {
    const options = pick(req.query, ['page', 'limit']);
    const result = await quizService.getAttemptsByCourse(req.params.courseId, options);

    res.status(200).json({
        success: true,
        data: result,
    });
});

const getAttempt = catchAsync(async (req, res) => {
    const attempt = await quizService.getAttempt(req.params.attemptId);

    res.status(200).json({
        success: true,
        data: attempt,
    });
});

module.exports = {
    getQuizByLesson,
    getQuiz,
    getQuizWithQuestions,
    getQuizWithAnswers,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    getQuestions,
    getQuestion,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    submitQuiz,
    getMyAttempts,
    getAttemptsByCourse,
    getAttempt,
};