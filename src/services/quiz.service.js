const Quiz = require('../models/quiz.model');
const Question = require('../models/question.model');
const QuizAttempt = require('../models/quizAttempt.model');
const Lesson = require('../models/lesson.model');
const ApiError = require('../utils/ApiError');

// ─── Private helpers ──────────────────────────────────────────────────────────

const getQuizById = async (quizId) => {
    const quiz = await Quiz.findById(quizId);
    if (!quiz) throw new ApiError(404, 'Không tìm thấy quiz');
    return quiz;
};

const getQuestionById = async (questionId) => {
    const question = await Question.findById(questionId);
    if (!question) throw new ApiError(404, 'Không tìm thấy câu hỏi');
    return question;
};

// ─── Quiz query ───────────────────────────────────────────────────────────────

const getQuizByLesson = async (lessonId) => {
    const quiz = await Quiz.findOne({ lessonId, isActive: true });
    if (!quiz) throw new ApiError(404, 'Bài học này chưa có quiz');
    return quiz;
};

const getQuiz = async (quizId) => {
    return getQuizById(quizId);
};

// Lấy quiz kèm toàn bộ câu hỏi — dùng khi học viên bắt đầu làm bài
const getQuizWithQuestions = async (quizId) => {
    const quiz = await getQuizById(quizId);

    const questions = await Question.find({ quizId, isActive: true })
        .sort({ order: 1 })
        .select('-answers.isCorrect'); // ẩn đáp án đúng khi trả về cho học viên

    return { quiz, questions };
};

// Lấy quiz kèm đáp án — dùng cho instructor/admin quản lý
const getQuizWithAnswers = async (quizId) => {
    const quiz = await getQuizById(quizId);
    const questions = await Question.find({ quizId, isActive: true }).sort({ order: 1 });

    return { quiz, questions };
};

// ─── Quiz mutation ────────────────────────────────────────────────────────────

const createQuiz = async (data) => {
    const lesson = await Lesson.findById(data.lessonId);
    if (!lesson) throw new ApiError(404, 'Không tìm thấy bài học');
    if (lesson.type !== 'quiz') throw new ApiError(400, 'Bài học này không phải loại quiz');

    const existing = await Quiz.findOne({ lessonId: data.lessonId });
    if (existing) throw new ApiError(400, 'Bài học này đã có quiz rồi');

    return Quiz.create({ ...data, courseId: lesson.courseId });
};

const updateQuiz = async (quizId, updateData) => {
    const quiz = await getQuizById(quizId);

    Object.assign(quiz, updateData);
    await quiz.save();
    return quiz;
};

const deleteQuiz = async (quizId) => {
    const quiz = await getQuizById(quizId);

    quiz.isActive = false;
    await quiz.save();
    return quiz;
};

// ─── Question query ───────────────────────────────────────────────────────────

const getQuestions = async (quizId) => {
    await getQuizById(quizId);
    return Question.find({ quizId, isActive: true }).sort({ order: 1 });
};

const getQuestion = async (questionId) => {
    return getQuestionById(questionId);
};

// ─── Question mutation ────────────────────────────────────────────────────────

const createQuestion = async (data) => {
    await getQuizById(data.quizId);

    const hasCorrect = data.answers.some((a) => a.isCorrect);
    if (!hasCorrect) throw new ApiError(400, 'Câu hỏi phải có ít nhất 1 đáp án đúng');

    if (data.type === 'single') {
        const correctCount = data.answers.filter((a) => a.isCorrect).length;
        if (correctCount > 1) {
            throw new ApiError(400, 'Câu hỏi single choice chỉ được có 1 đáp án đúng');
        }
    }

    return Question.create(data);
};

const updateQuestion = async (questionId, updateData) => {
    const question = await getQuestionById(questionId);

    if (updateData.answers) {
        const hasCorrect = updateData.answers.some((a) => a.isCorrect);
        if (!hasCorrect) throw new ApiError(400, 'Câu hỏi phải có ít nhất 1 đáp án đúng');

        const type = updateData.type || question.type;
        if (type === 'single') {
            const correctCount = updateData.answers.filter((a) => a.isCorrect).length;
            if (correctCount > 1) {
                throw new ApiError(400, 'Câu hỏi single choice chỉ được có 1 đáp án đúng');
            }
        }
    }

    Object.assign(question, updateData);
    await question.save();
    return question;
};

const deleteQuestion = async (questionId) => {
    const question = await getQuestionById(questionId);

    question.isActive = false;
    await question.save();
    return question;
};

const reorderQuestions = async (quizId, orders) => {
    const ops = orders.map(({ id, order }) => ({
        updateOne: {
            filter: { _id: id, quizId },
            update: { $set: { order } },
        },
    }));

    await Question.bulkWrite(ops);
};

// ─── Quiz attempt ─────────────────────────────────────────────────────────────

const submitQuiz = async (quizId, userId, submittedAnswers) => {
    const quiz = await getQuizById(quizId);
    const questions = await Question.find({ quizId, isActive: true });

    if (!questions.length) throw new ApiError(400, 'Quiz chưa có câu hỏi nào');

    // Chấm điểm
    let totalPoints = 0;
    let earnedPoints = 0;

    const gradedAnswers = questions.map((question) => {
        totalPoints += question.points;

        const submitted = submittedAnswers.find(
            (a) => a.questionId.toString() === question._id.toString()
        );

        if (!submitted) {
            return {
                questionId: question._id,
                selectedAnswerIds: [],
                isCorrect: false,
                pointsEarned: 0,
            };
        }

        const correctIds = question.answers
            .filter((a) => a.isCorrect)
            .map((a) => a._id.toString())
            .sort();

        const selectedIds = submitted.selectedAnswerIds.map((id) => id.toString()).sort();

        const isCorrect = JSON.stringify(correctIds) === JSON.stringify(selectedIds);

        if (isCorrect) earnedPoints += question.points;

        return {
            questionId: question._id,
            selectedAnswerIds: submitted.selectedAnswerIds,
            isCorrect,
            pointsEarned: isCorrect ? question.points : 0,
        };
    });

    const score = totalPoints > 0 ? Math.round((earnedPoints / totalPoints) * 100) : 0;
    const passed = score >= quiz.passScore;

    const attempt = await QuizAttempt.create({
        quizId,
        userId,
        courseId: quiz.courseId,
        answers: gradedAnswers,
        totalPoints,
        earnedPoints,
        score,
        passed,
    });

    return attempt;
};

const getMyAttempts = async (quizId, userId, options = {}) => {
    return QuizAttempt.paginate(
        { quizId, userId },
        {
            page: options.page || 1,
            limit: options.limit || 10,
            sortBy: 'attemptedAt:desc',
        }
    );
};

const getAttemptsByCourse = async (courseId, options = {}) => {
    return QuizAttempt.paginate(
        { courseId },
        {
            page: options.page || 1,
            limit: options.limit || 10,
            sortBy: 'attemptedAt:desc',
            populate: [
                { path: 'userId', select: 'name email' },
                { path: 'quizId', select: 'title passScore' },
            ],
        }
    );
};

const getAttempt = async (attemptId) => {
    const attempt = await QuizAttempt.findById(attemptId)
        .populate('quizId', 'title passScore')
        .populate('userId', 'name email');
    if (!attempt) throw new ApiError(404, 'Không tìm thấy lần làm bài');
    return attempt;
};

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