const Joi = require('joi');
const { objectId } = require('./custom.validation');

const courseIdParam = Joi.object().keys({
    courseId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'courseId không được để trống',
        'any.required': 'courseId là bắt buộc',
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

const accessTypeSchema = Joi.string()
    .valid('open', 'approval_required', 'invite_only')
    .messages({ 'any.only': 'Loại khóa học không hợp lệ' });

const levelSchema = Joi.string()
    .valid('all', 'beginner', 'intermediate', 'advanced')
    .messages({ 'any.only': 'Trình độ không hợp lệ' });

const statusSchema = Joi.string()
    .valid('active', 'inactive')
    .messages({ 'any.only': 'Trạng thái không hợp lệ' });

const getCourses = {
    query: Joi.object().keys({
        instructorId: Joi.string().custom(objectId).messages({
            'string.base': 'instructorId phải là chuỗi',
        }),
        status: statusSchema,
        accessType: accessTypeSchema,
        level: levelSchema,
        ...paginationQuery,
    }),
};

const getCourse = {
    params: courseIdParam,
};

const getCourseWithDetails = {
    params: courseIdParam,
};

const getCoursesByInstructor = {
    params: Joi.object().keys({
        instructorId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'instructorId không được để trống',
            'any.required': 'instructorId là bắt buộc',
        }),
    }),
    query: Joi.object().keys({
        ...paginationQuery,
    }),
};

const getPublicCourses = {
    query: Joi.object().keys({
        level: levelSchema,
        ...paginationQuery,
    }),
};

const checkCourseAccess = {
    params: courseIdParam,
};

const createCourse = {
    body: Joi.object().keys({
        instructorId: Joi.string().required().custom(objectId).messages({
            'string.base': 'Giảng viên phải là chuỗi',
            'string.empty': 'Giảng viên không được để trống',
            'any.required': 'Giảng viên là bắt buộc',
        }),
        categoryId: Joi.string().required().custom(objectId).messages({
            'string.base': 'Danh mục phải là chuỗi',
            'string.empty': 'Danh mục không được để trống',
            'any.required': 'Danh mục là bắt buộc',
        }),
        title: Joi.string().required().trim().max(100).messages({
            'string.base': 'Tiêu đề phải là chuỗi',
            'string.empty': 'Tiêu đề không được để trống',
            'string.max': 'Tiêu đề không quá 100 ký tự',
            'any.required': 'Tiêu đề là bắt buộc',
        }),
        description: Joi.string().required().messages({
            'string.base': 'Mô tả phải là chuỗi',
            'string.empty': 'Mô tả không được để trống',
        }),

        price: Joi.number().min(0).default(0),
        originalPrice: Joi.number().min(0).default(0),

        accessType: accessTypeSchema.default('open'),
        level: levelSchema.required(),

        status: statusSchema.default('active'),

        coursesImage: Joi.string().uri().allow(''),

        objectives: Joi.array().items(Joi.string()).default([]),
        requirements: Joi.array().items(Joi.string()).default([]),
    }),
};

const updateCourse = {
    params: courseIdParam,
    body: Joi.object().keys({
        instructorId: Joi.string().custom(objectId),

        categoryId: Joi.string().custom(objectId),

        title: Joi.string().trim().max(100),
        description: Joi.string(),

        price: Joi.number().min(0),
        originalPrice: Joi.number().min(0),

        accessType: accessTypeSchema,
        level: levelSchema,

        coursesImage: Joi.string().uri().allow(''),

        objectives: Joi.array().items(Joi.string()),
    }).min(1).messages({
        'object.min': 'Cần ít nhất một trường để cập nhật',
    }),
};

const updateCourseStatus = {
    params: courseIdParam,
    body: Joi.object().keys({
        status: statusSchema.required().messages({
            'any.required': 'Trạng thái là bắt buộc',
        }),
    }),
};

const deleteCourse = {
    params: courseIdParam,
};

const hardDeleteCourse = {
    params: courseIdParam,
};

module.exports = {
    getCourses,
    getCourse,
    getCourseWithDetails,
    getCoursesByInstructor,
    getPublicCourses,
    checkCourseAccess,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    hardDeleteCourse,
};