const mongoose = require('mongoose');
const { toJSON, paginate } = require('./plugins');

const enrollmentRequestSchema = mongoose.Schema(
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
                values: ['pending', 'approved', 'rejected'],
                message: 'Trạng thái không hợp lệ',
            },
            default: 'pending',
        },
        note: {
            type: String,
            default: '',
            trim: true,
        },
        reviewedBy: {
            type: mongoose.SchemaTypes.ObjectId,
            ref: 'User',
            default: null,
        },
        requestedAt: {
            type: Date,
            default: Date.now,
        },
        reviewedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

enrollmentRequestSchema.index({ userId: 1, courseId: 1 });
enrollmentRequestSchema.index({ courseId: 1, status: 1 });
enrollmentRequestSchema.index({ status: 1 });

enrollmentRequestSchema.plugin(toJSON);
enrollmentRequestSchema.plugin(paginate);

/**
 * @typedef EnrollmentRequest
 * @property {string} _id
 * @property {string} userId - ID học viên
 * @property {string} courseId - ID khóa học
 * @property {string} status - Trạng thái: pending | approved | rejected
 * @property {string} note - Lý do từ chối hoặc ghi chú
 * @property {string} reviewedBy - Instructor hoặc admin đã duyệt
 * @property {Date} requestedAt - Ngày gửi yêu cầu
 * @property {Date} reviewedAt - Ngày được duyệt/từ chối
 * @property {Date} createdAt
 * @property {Date} updatedAt
 */

const EnrollmentRequest = mongoose.model('EnrollmentRequest', enrollmentRequestSchema);

module.exports = EnrollmentRequest;