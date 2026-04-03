const mongoose = require('mongoose');
const { toJSON } = require('./plugins');

const answerSchema = mongoose.Schema(
    {
        text: {
            type: String,
            required: [true, 'Nội dung đáp án là bắt buộc'],
            trim: true,
        },
        isCorrect: {
            type: Boolean,
            default: false,
        },
    },
    { _id: true }
);

const questionSchema = mongoose.Schema(
    {
        quizId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Quiz',
            required: [true, 'Quiz là bắt buộc'],
        },
        text: {
            type: String,
            required: [true, 'Nội dung câu hỏi là bắt buộc'],
            trim: true,
        },
        type: {
            type: String,
            enum: {
                values: ['single', 'multiple'],
                message: 'Loại câu hỏi không hợp lệ',
            },
            default: 'single',
        },
        points: {
            type: Number,
            default: 1,
            min: 1,
        },
        order: {
            type: Number,
            default: 0,
        },
        answers: {
            type: [answerSchema],
            validate: {
                validator(answers) {
                    return answers && answers.length >= 2;
                },
                message: 'Câu hỏi phải có ít nhất 2 đáp án',
            },
        },
        isActive: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

questionSchema.index({ quizId: 1, order: 1 });

questionSchema.plugin(toJSON);

/**
 * @typedef Question
 * @property {string} _id
 * @property {string} quizId - ID quiz
 * @property {string} text - Nội dung câu hỏi
 * @property {string} type - Loại: single (1 đáp án) | multiple (nhiều đáp án)
 * @property {number} points - Điểm của câu hỏi
 * @property {number} order - Thứ tự câu hỏi
 * @property {Array} answers - Danh sách đáp án
 * @property {boolean} isActive - Trạng thái
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const Question = mongoose.model('Question', questionSchema);

module.exports = Question;