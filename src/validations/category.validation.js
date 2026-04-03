const Joi = require('joi');
const { objectId } = require('./custom.validation');

const getCategories = {
    query: Joi.object().keys({
        parentId: Joi.string().custom(objectId).messages({
            'string.base': 'parentId phải là chuỗi',
        }),
        isActive: Joi.boolean(),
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
    }),
};

const getCategory = {
    params: Joi.object().keys({
        categoryId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'categoryId không được để trống',
            'any.required': 'categoryId là bắt buộc',
        }),
    }),
};

const getCategoryBySlug = {
    params: Joi.object().keys({
        slug: Joi.string().required().trim().messages({
            'string.empty': 'Slug không được để trống',
            'any.required': 'Slug là bắt buộc',
        }),
    }),
};

const getChildCategories = {
    params: Joi.object().keys({
        categoryId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'categoryId không được để trống',
            'any.required': 'categoryId là bắt buộc',
        }),
    }),
};

const createCategory = {
    body: Joi.object().keys({
        name: Joi.string().required().trim().max(100).messages({
            'string.base': 'Tên danh mục phải là chuỗi',
            'string.empty': 'Tên danh mục không được để trống',
            'string.max': 'Tên danh mục không quá 100 ký tự',
            'any.required': 'Tên danh mục là bắt buộc',
        }),
        parentId: Joi.string().custom(objectId).allow(null).default(null).messages({
            'string.base': 'parentId phải là chuỗi',
        }),
        order: Joi.number().integer().min(0).default(0).messages({
            'number.base': 'Thứ tự phải là số',
            'number.integer': 'Thứ tự phải là số nguyên',
            'number.min': 'Thứ tự không được âm',
        }),
        isActive: Joi.boolean().default(true),
    }),
};

const updateCategory = {
    params: Joi.object().keys({
        categoryId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'categoryId không được để trống',
            'any.required': 'categoryId là bắt buộc',
        }),
    }),
    body: Joi.object().keys({
        name: Joi.string().trim().max(100).messages({
            'string.base': 'Tên danh mục phải là chuỗi',
            'string.empty': 'Tên danh mục không được để trống',
            'string.max': 'Tên danh mục không quá 100 ký tự',
        }),
        parentId: Joi.string().custom(objectId).allow(null).messages({
            'string.base': 'parentId phải là chuỗi',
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

const deleteCategory = {
    params: Joi.object().keys({
        categoryId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'categoryId không được để trống',
            'any.required': 'categoryId là bắt buộc',
        }),
    }),
};

const reorderCategories = {
    body: Joi.object().keys({
        orders: Joi.array()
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
            }),
    }),
};

module.exports = {
    getCategories,
    getCategory,
    getCategoryBySlug,
    getChildCategories,
    createCategory,
    updateCategory,
    deleteCategory,
    reorderCategories,
};