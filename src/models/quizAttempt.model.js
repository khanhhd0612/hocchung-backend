const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');

const answerSubmitSchema = mongoose.Schema(
    {
        questionId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Question',
            required: true,
        },
        selectedAnswerIds: [
            {
                type: mongoose.SchemaTypes.ObjectId,
            },
        ],
        isCorrect: {
            type: Boolean,
            default: false,
        },
        pointsEarned: {
            type: Number,
            default: 0,
        },
    },
    { _id: false }
);

const quizAttemptSchema = mongoose.Schema(
    {
        quizId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Quiz',
            required: [true, 'Quiz là bắt buộc'],
        },
        userId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'User',
            required: [true, 'Học viên là bắt buộc'],
        },
        courseId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Courses',
            required: [true, 'Khóa học là bắt buộc'],
        },
        answers: [answerSubmitSchema],
        totalPoints: {
            type: Number,
            default: 0,
        },
        earnedPoints: {
            type: Number,
            default: 0,
        },
        score: {
            type: Number,
            default: 0,
            min: 0,
            max: 100,
        },
        passed: {
            type: Boolean,
            default: false,
        },
        attemptedAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        timestamps: true,
    }
);

quizAttemptSchema.index({ quizId: 1, userId: 1 });
quizAttemptSchema.index({ userId: 1, courseId: 1 });

quizAttemptSchema.plugin(toJSON);
quizAttemptSchema.plugin(paginate);

/**
 * @typedef QuizAttempt
 * @property {string} _id
 * @property {string} quizId - ID quiz
 * @property {string} userId - ID học viên
 * @property {string} courseId - ID khóa học
 * @property {Array} answers - Danh sách câu trả lời
 * @property {number} totalPoints - Tổng điểm tối đa
 * @property {number} earnedPoints - Điểm đạt được
 * @property {number} score - Phần trăm điểm (0-100)
 * @property {boolean} passed - Đã đạt hay chưa
 * @property {Date} attemptedAt - Thời điểm làm bài
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const QuizAttempt = mongoose.model('QuizAttempt', quizAttemptSchema);

module.exports = QuizAttempt;