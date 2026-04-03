const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');

const lessonSchema = mongoose.Schema(
    {
        sectionId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Section',
            required: [true, 'Chương học là bắt buộc'],
        },
        courseId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Courses',
            required: [true, 'Khóa học là bắt buộc'],
        },
        title: {
            type: String,
            required: [true, 'Tiêu đề bài học là bắt buộc'],
            trim: true,
        },
        type: {
            type: String,
            enum: {
                values: ['video', 'article', 'quiz'],
                message: 'Loại bài học không hợp lệ',
            },
            required: [true, 'Loại bài học là bắt buộc'],
        },
        contentUrl: {
            type: String,
            required: function () {
                return this.type === 'video';
            },
            validate: {
                validator: function (v) {
                    if (this.type !== 'video') return true;

                    return /^[a-zA-Z0-9_-]{11}$/.test(v);
                },
                message: 'Video ID không hợp lệ',
            },
        },
        duration: {
            type: Number,
            default: 0,
        },
        order: {
            type: Number,
            default: 0,
        },
        isPreview: {
            type: Boolean,
            default: false,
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

lessonSchema.index({ sectionId: 1, order: 1 });
lessonSchema.index({ courseId: 1 });

lessonSchema.plugin(toJSON);
lessonSchema.plugin(paginate);

/**
 * @typedef Lesson
 * @property {string} _id
 * @property {string} sectionId - ID chương học
 * @property {string} courseId - ID khóa học
 * @property {string} title - Tiêu đề bài học
 * @property {string} type - Loại: video | article | quiz
 * @property {string} contentUrl - URL nội dung (video/tài liệu)
 * @property {number} duration - Thời lượng (giây)
 * @property {number} order - Thứ tự bài học trong chương
 * @property {boolean} isPreview - Cho xem thử không cần đăng ký
 * @property {boolean} isActive - Trạng thái
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const Lesson = mongoose.model('Lesson', lessonSchema);

module.exports = Lesson;