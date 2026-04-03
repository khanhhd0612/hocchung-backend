const Joi = require('joi');
const { objectId } = require('./custom.validation');

// ─── Reusable schemas ─────────────────────────────────────────────────────────

const enrollmentIdParam = Joi.object().keys({
    enrollmentId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'enrollmentId không được để trống',
        'any.required': 'enrollmentId là bắt buộc',
    }),
});

const requestIdParam = Joi.object().keys({
    requestId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'requestId không được để trống',
        'any.required': 'requestId là bắt buộc',
    }),
});

const paginationQuery = {
    sortBy: Joi.string(),
    limit: Joi.number().integer().min(1).max(100).messages({
        'number.base': 'Limit phải là số',
        'number.integer': 'Limit phải là số nguyên',
        'number.min': 'Limit tối thiểu là 1',
        'number.max': 'Limit tối đa là 100',
    }),
    page: Joi.number().integer().min(1).messages({
        'number.base': 'Page phải là số',
        'number.integer': 'Page phải là số nguyên',
        'number.min': 'Page tối thiểu là 1',
    }),
};

// ─── Enrollment ───────────────────────────────────────────────────────────────

const getEnrollments = {
    query: Joi.object().keys({
        courseId: Joi.string().custom(objectId).messages({
            'string.base': 'courseId phải là chuỗi',
        }),
        userId: Joi.string().custom(objectId).messages({
            'string.base': 'userId phải là chuỗi',
        }),
        status: Joi.string().valid('active', 'pending').messages({
            'any.only': 'Trạng thái không hợp lệ',
        }),
        ...paginationQuery,
    }),
};

const getMyEnrollments = {
    query: Joi.object().keys({
        ...paginationQuery,
    }),
};

const getEnrollmentsByCourse = {
    params: Joi.object().keys({
        courseId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'courseId không được để trống',
            'any.required': 'courseId là bắt buộc',
        }),
    }),
    query: Joi.object().keys({
        ...paginationQuery,
    }),
};

const getEnrollment = {
    params: enrollmentIdParam,
};

const enroll = {
    body: Joi.object().keys({
        courseId: Joi.string().required().custom(objectId).messages({
            'string.base': 'courseId phải là chuỗi',
            'string.empty': 'courseId không được để trống',
            'any.required': 'courseId là bắt buộc',
        }),
    }),
};

const addEnrollmentByAdmin = {
    body: Joi.object().keys({
        courseId: Joi.string().required().custom(objectId).messages({
            'string.base': 'courseId phải là chuỗi',
            'string.empty': 'courseId không được để trống',
            'any.required': 'courseId là bắt buộc',
        }),
        userId: Joi.string().required().custom(objectId).messages({
            'string.base': 'userId phải là chuỗi',
            'string.empty': 'userId không được để trống',
            'any.required': 'userId là bắt buộc',
        }),
    }),
};

const removeEnrollment = {
    params: enrollmentIdParam,
};

// ─── Enrollment Request ───────────────────────────────────────────────────────

const getEnrollmentRequests = {
    query: Joi.object().keys({
        courseId: Joi.string().custom(objectId).messages({
            'string.base': 'courseId phải là chuỗi',
        }),
        userId: Joi.string().custom(objectId).messages({
            'string.base': 'userId phải là chuỗi',
        }),
        status: Joi.string()
            .valid('pending', 'approved', 'rejected')
            .messages({ 'any.only': 'Trạng thái không hợp lệ' }),
        ...paginationQuery,
    }),
};

const getEnrollmentRequest = {
    params: requestIdParam,
};

const approveRequest = {
    params: requestIdParam,
};

const rejectRequest = {
    params: requestIdParam,
    body: Joi.object().keys({
        note: Joi.string().trim().max(500).allow('').messages({
            'string.max': 'Ghi chú không quá 500 ký tự',
        }),
    }),
};

module.exports = {
    getEnrollments,
    getMyEnrollments,
    getEnrollmentsByCourse,
    getEnrollment,
    enroll,
    addEnrollmentByAdmin,
    removeEnrollment,
    getEnrollmentRequests,
    getEnrollmentRequest,
    approveRequest,
    rejectRequest,
};