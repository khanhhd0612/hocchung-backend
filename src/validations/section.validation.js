const Joi = require('joi');
const { objectId } = require('./custom.validation');

const courseIdParam = Joi.object().keys({
    courseId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'courseId không được để trống',
        'any.required': 'courseId là bắt buộc',
    }),
});

const sectionIdParam = Joi.object().keys({
    sectionId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'sectionId không được để trống',
        'any.required': 'sectionId là bắt buộc',
    }),
});

const lessonIdParam = Joi.object().keys({
    lessonId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'lessonId không được để trống',
        'any.required': 'lessonId là bắt buộc',
    }),
});

const reorderSchema = Joi.array()
    .items(
        Joi.object().keys({
            id: Joi.string().required().custom(objectId).messages({
                'string.empty': 'id không được để trống',
                'any.required': 'id là bắt buộc',
            }),
            order: Joi.number().integer().min(0).required().messages({
                'number.base': 'Thứ tự phải là số',
                'number.integer': 'Thứ tự phải là số nguyên',
                'number.min': 'Thứ tự không được âm',
                'any.required': 'Thứ tự là bắt buộc',
            }),
        })
    )
    .min(1)
    .required()
    .messages({
        'array.base': 'orders phải là mảng',
        'array.min': 'orders cần ít nhất 1 phần tử',
        'any.required': 'orders là bắt buộc',
    });

const getSectionsByCourse = {
    params: courseIdParam,
};

const getSection = {
    params: sectionIdParam,
};

const getCourseContent = {
    params: courseIdParam,
};

const createSection = {
    body: Joi.object().keys({
        courseId: Joi.string().required().custom(objectId).messages({
            'string.base': 'courseId phải là chuỗi',
            'string.empty': 'courseId không được để trống',
            'any.required': 'courseId là bắt buộc',
        }),
        title: Joi.string().required().trim().max(200).messages({
            'string.base': 'Tiêu đề phải là chuỗi',
            'string.empty': 'Tiêu đề không được để trống',
            'string.max': 'Tiêu đề không quá 200 ký tự',
            'any.required': 'Tiêu đề là bắt buộc',
        }),
        order: Joi.number().integer().min(0).default(0).messages({
            'number.base': 'Thứ tự phải là số',
            'number.integer': 'Thứ tự phải là số nguyên',
            'number.min': 'Thứ tự không được âm',
        }),
    }),
};

const updateSection = {
    params: sectionIdParam,
    body: Joi.object().keys({
        title: Joi.string().trim().max(200).messages({
            'string.base': 'Tiêu đề phải là chuỗi',
            'string.empty': 'Tiêu đề không được để trống',
            'string.max': 'Tiêu đề không quá 200 ký tự',
        }),
        order: Joi.number().integer().min(0).messages({
            'number.base': 'Thứ tự phải là số',
            'number.integer': 'Thứ tự phải là số nguyên',
            'number.min': 'Thứ tự không được âm',
        }),
        isActive: Joi.boolean(),
    }).min(1).messages({
        'object.min': 'Cần ít nhất một trường để cập nhật',
    }),
};

const deleteSection = {
    params: sectionIdParam,
};

const reorderSections = {
    params: courseIdParam,
    body: Joi.object().keys({
        orders: reorderSchema,
    }),
};

const getLessonsBySection = {
    params: sectionIdParam,
};

const getLesson = {
    params: lessonIdParam,
};

const createLesson = {
    body: Joi.object().keys({
        sectionId: Joi.string().required().custom(objectId).messages({
            'string.base': 'sectionId phải là chuỗi',
            'string.empty': 'sectionId không được để trống',
            'any.required': 'sectionId là bắt buộc',
        }),
        title: Joi.string().required().trim().max(200).messages({
            'string.base': 'Tiêu đề phải là chuỗi',
            'string.empty': 'Tiêu đề không được để trống',
            'string.max': 'Tiêu đề không quá 200 ký tự',
            'any.required': 'Tiêu đề là bắt buộc',
        }),
        type: Joi.string()
            .required()
            .valid('video', 'article', 'quiz')
            .messages({
                'any.only': 'Loại bài học không hợp lệ',
                'any.required': 'Loại bài học là bắt buộc',
            }),
        contentUrl: Joi.string().uri().allow('').messages({
            'string.uri': 'URL nội dung không hợp lệ',
        }),
        duration: Joi.number().integer().min(0).default(0).messages({
            'number.base': 'Thời lượng phải là số',
            'number.integer': 'Thời lượng phải là số nguyên',
            'number.min': 'Thời lượng không được âm',
        }),
        order: Joi.number().integer().min(0).default(0).messages({
            'number.base': 'Thứ tự phải là số',
            'number.integer': 'Thứ tự phải là số nguyên',
            'number.min': 'Thứ tự không được âm',
        }),
        isPreview: Joi.boolean().default(false),
    }),
};

const updateLesson = {
    params: lessonIdParam,
    body: Joi.object().keys({
        title: Joi.string().trim().max(200).messages({
            'string.base': 'Tiêu đề phải là chuỗi',
            'string.empty': 'Tiêu đề không được để trống',
            'string.max': 'Tiêu đề không quá 200 ký tự',
        }),
        type: Joi.string()
            .valid('video', 'article', 'quiz')
            .messages({ 'any.only': 'Loại bài học không hợp lệ' }),
        contentUrl: Joi.string().uri().allow('').messages({
            'string.uri': 'URL nội dung không hợp lệ',
        }),
        duration: Joi.number().integer().min(0).messages({
            'number.base': 'Thời lượng phải là số',
            'number.integer': 'Thời lượng phải là số nguyên',
            'number.min': 'Thời lượng không được âm',
        }),
        order: Joi.number().integer().min(0).messages({
            'number.base': 'Thứ tự phải là số',
            'number.integer': 'Thứ tự phải là số nguyên',
            'number.min': 'Thứ tự không được âm',
        }),
        isPreview: Joi.boolean(),
        isActive: Joi.boolean(),
    }).min(1).messages({
        'object.min': 'Cần ít nhất một trường để cập nhật',
    }),
};

const deleteLesson = {
    params: lessonIdParam,
};

const reorderLessons = {
    params: sectionIdParam,
    body: Joi.object().keys({
        orders: reorderSchema,
    }),
};

module.exports = {
    getSectionsByCourse,
    getSection,
    getCourseContent,
    createSection,
    updateSection,
    deleteSection,
    reorderSections,
    getLessonsBySection,
    getLesson,
    createLesson,
    updateLesson,
    deleteLesson,
    reorderLessons,
};