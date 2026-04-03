const mongoose = require('mongoose');
const validator = require('validator');
const { toJSON, paginate } = require('./plugins');

const coursesSchema = mongoose.Schema(
    {
        instructorId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'User',
            required: [true, 'Giảng viên là bắt buộc'],
        },
        categoryId: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'Category',
            required: [true, 'Danh mục là bắt buộc'],
        },
        title: {
            type: String,
            required: [true, 'Tiêu đề là bắt buộc'],
            trim: true,
        },
        description: {
            type: String,
        },
        price: {
            type: Number,
            default: 0
        },
        accessType: {
            type: String,
            enum: {
                values: ['open', 'approval_required', 'invite_only'],
                message: 'Loại khóa học không hợp lệ'
            },
            default: 'open'
        },
        coursesImage: {
            type: String,
            default: '',
            validate(value) {
                if (value && !validator.isURL(value)) {
                    throw new Error('URL ảnh không hợp lệ');
                }
            }
        },
        status: {
            type: String,
            enum: {
                values: ['active', 'inactive'],
                message: 'Trạng thái không hợp lệ'
            },
            default: 'active'
        },
        //
        originalPrice: {
            type: Number,
            default: 0,
        },
        objectives: {
            type: [String],
            default: [],
        },
        avgRating: {
            type: Number,
            default: 0,
            min: 0,
            max: 5,
        },
        totalStudents: {
            type: Number,
            default: 0,
        },
        //
        level: {
            type: String,
            enum: {
                values: ['all', 'beginner', 'intermediate', 'advanced'],
                message: 'Trình độ không hợp lệ'
            },
            default: 'beginner'
        },
        createdBy: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'User',
            required: true
        },
    },
    {
        timestamps: true
    }
);

coursesSchema.index({ instructorId: 1 });
coursesSchema.index({ status: 1 });
coursesSchema.index({ createdAt: -1 });

coursesSchema.plugin(toJSON);
coursesSchema.plugin(paginate);

/**
 * @typedef User
 * @property {string} _id
 * @property {string} instructorId - id giảng viên
 * @property {string} title - tiêu đề
 * @property {number} price - giá khóa học
 * @property {string} imageUrl - URL ảnh
 * @property {string} accessType - loại khóa học
 * @property {boolean} status - trạng thái
 * @property {Date} createdAt - Ngày tạo
 * @property {Date} updatedAt - Ngày cập nhật
 */

const Course = mongoose.model('Courses', coursesSchema);

module.exports = Course;
