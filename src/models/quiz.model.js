const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');

const quizSchema = mongoose.Schema(
    {
        lessonId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Lesson',
            required: [true, 'Bài học là bắt buộc'],
        },
        courseId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Courses',
            required: [true, 'Khóa học là bắt buộc'],
        },
        title: {
            type: String,
            required: [true, 'Tiêu đề quiz là bắt buộc'],
            trim: true,
        },
        passScore: {
            type: Number,
            default: 70,
            min: 0,
            max: 100,
        },
        timeLimitSec: {
            type: Number,
            default: 0, // 0 = không giới hạn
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

quizSchema.index({ lessonId: 1 });
quizSchema.index({ courseId: 1 });

quizSchema.plugin(toJSON);
quizSchema.plugin(paginate);

/**
 * @typedef Quiz
 * @property {string} _id
 * @property {string} lessonId - ID bài học chứa quiz
 * @property {string} courseId - ID khóa học
 * @property {string} title - Tiêu đề quiz
 * @property {number} passScore - Điểm đạt (0-100), mặc định 70
 * @property {number} timeLimitSec - Giới hạn thời gian (giây), 0 = không giới hạn
 * @property {boolean} isActive - Trạng thái
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const Quiz = mongoose.model('Quiz', quizSchema);

module.exports = Quiz;