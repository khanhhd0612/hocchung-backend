const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');

const enrollmentSchema = mongoose.Schema(
    {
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
        status: {
            type: String,
            enum: {
                values: ['active', 'pending'],
                message: 'Trạng thái không hợp lệ',
            },
            default: 'active',
        },
        addedBy: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'User',
            default: null,
        },
        progressPct: {
            type: Number,
            default: 0,
            min: 0,
            max: 100,
        },
        enrolledAt: {
            type: Date,
            default: Date.now,
        },
        approvedAt: {
            type: Date,
            default: null,
        },
        completedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

enrollmentSchema.index({ userId: 1, courseId: 1 }, { unique: true });
enrollmentSchema.index({ courseId: 1 });
enrollmentSchema.index({ status: 1 });

enrollmentSchema.plugin(toJSON);
enrollmentSchema.plugin(paginate);

/**
 * @typedef Enrollment
 * @property {string} _id
 * @property {string} userId - ID học viên
 * @property {string} courseId - ID khóa học
 * @property {string} status - Trạng thái: active | pending
 * @property {string} addedBy - Admin đã thêm (nếu invite_only)
 * @property {number} progressPct - Tiến độ học (0-100)
 * @property {Date} enrolledAt - Ngày đăng ký
 * @property {Date} approvedAt - Ngày được duyệt
 * @property {Date} completedAt - Ngày hoàn thành
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

module.exports = Enrollment;