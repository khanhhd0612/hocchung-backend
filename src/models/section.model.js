const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');

const sectionSchema = mongoose.Schema(
    {
        courseId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Courses',
            required: [true, 'Khóa học là bắt buộc'],
        },
        title: {
            type: String,
            required: [true, 'Tiêu đề chương là bắt buộc'],
            trim: true,
        },
        order: {
            type: Number,
            default: 0,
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

sectionSchema.index({ courseId: 1, order: 1 });

sectionSchema.plugin(toJSON);
sectionSchema.plugin(paginate);

/**
 * @typedef Section
 * @property {string} _id
 * @property {string} courseId - ID khóa học
 * @property {string} title - Tiêu đề chương
 * @property {number} order - Thứ tự chương
 * @property {boolean} isActive - Trạng thái
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const Section = mongoose.model('Section', sectionSchema);

module.exports = Section;