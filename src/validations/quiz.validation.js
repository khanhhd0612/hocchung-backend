const Joi = require('joi');
const { objectId } = require('./custom.validation');

// ─── Reusable schemas ─────────────────────────────────────────────────────────

const quizIdParam = Joi.object().keys({
    quizId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'quizId không được để trống',
        'any.required': 'quizId là bắt buộc',
    }),
});

const questionIdParam = Joi.object().keys({
    questionId: Joi.string().required().custom(objectId).messages({
        'string.empty': 'questionId không được để trống',
        'any.required': 'questionId là bắt buộc',
    }),
});

const paginationQuery = {
    page: Joi.number().integer().min(1).messages({
        'number.base': 'Page phải là số',
        'number.min': 'Page tối thiểu là 1',
    }),
    limit: Joi.number().integer().min(1).max(100).messages({
        'number.base': 'Limit phải là số',
        'number.min': 'Limit tối thiểu là 1',
        'number.max': 'Limit tối đa là 100',
    }),
};

const answerSchema = Joi.object().keys({
    text: Joi.string().required().trim().messages({
        'string.empty': 'Nội dung đáp án không được để trống',
        'any.required': 'Nội dung đáp án là bắt buộc',
    }),
    isCorrect: Joi.boolean().default(false),
});

const reorderSchema = Joi.array()
    .items(
        Joi.object().keys({
            id: Joi.string().required().custom(objectId).messages({
                'any.required': 'id là bắt buộc',
            }),
            order: Joi.number().integer().min(0).required().messages({
                'any.required': 'Thứ tự là bắt buộc',
                'number.min': 'Thứ tự không được âm',
            }),
        })
    )
    .min(1)
    .required()
    .messages({
        'array.min': 'orders cần ít nhất 1 phần tử',
        'any.required': 'orders là bắt buộc',
    });

// ─── Quiz ─────────────────────────────────────────────────────────────────────

const getQuizByLesson = {
    params: Joi.object().keys({
        lessonId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'lessonId không được để trống',
            'any.required': 'lessonId là bắt buộc',
        }),
    }),
};

const getQuiz = {
    params: quizIdParam,
};

const getQuizWithQuestions = {
    params: quizIdParam,
};

const getQuizWithAnswers = {
    params: quizIdParam,
};

const createQuiz = {
    body: Joi.object().keys({
        lessonId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'lessonId không được để trống',
            'any.required': 'lessonId là bắt buộc',
        }),
        title: Joi.string().required().trim().max(200).messages({
            'string.empty': 'Tiêu đề không được để trống',
            'string.max': 'Tiêu đề không quá 200 ký tự',
            'any.required': 'Tiêu đề là bắt buộc',
        }),
        passScore: Joi.number().integer().min(0).max(100).default(70).messages({
            'number.base': 'Điểm đạt phải là số',
            'number.min': 'Điểm đạt tối thiểu là 0',
            'number.max': 'Điểm đạt tối đa là 100',
        }),
        timeLimitSec: Joi.number().integer().min(0).default(0).messages({
            'number.base': 'Thời gian phải là số',
            'number.min': 'Thời gian không được âm',
        }),
    }),
};

const updateQuiz = {
    params: quizIdParam,
    body: Joi.object().keys({
        title: Joi.string().trim().max(200).messages({
            'string.empty': 'Tiêu đề không được để trống',
            'string.max': 'Tiêu đề không quá 200 ký tự',
        }),
        passScore: Joi.number().integer().min(0).max(100).messages({
            'number.base': 'Điểm đạt phải là số',
            'number.min': 'Điểm đạt tối thiểu là 0',
            'number.max': 'Điểm đạt tối đa là 100',
        }),
        timeLimitSec: Joi.number().integer().min(0).messages({
            'number.base': 'Thời gian phải là số',
            'number.min': 'Thời gian không được âm',
        }),
        isActive: Joi.boolean(),
    }).min(1).messages({
        'object.min': 'Cần ít nhất một trường để cập nhật',
    }),
};

const deleteQuiz = {
    params: quizIdParam,
};

// ─── Question ─────────────────────────────────────────────────────────────────

const getQuestions = {
    params: quizIdParam,
};

const getQuestion = {
    params: questionIdParam,
};

const createQuestion = {
    body: Joi.object().keys({
        quizId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'quizId không được để trống',
            'any.required': 'quizId là bắt buộc',
        }),
        text: Joi.string().required().trim().messages({
            'string.empty': 'Nội dung câu hỏi không được để trống',
            'any.required': 'Nội dung câu hỏi là bắt buộc',
        }),
        type: Joi.string().valid('single', 'multiple').default('single').messages({
            'any.only': 'Loại câu hỏi không hợp lệ',
        }),
        points: Joi.number().integer().min(1).default(1).messages({
            'number.base': 'Điểm phải là số',
            'number.min': 'Điểm tối thiểu là 1',
        }),
        order: Joi.number().integer().min(0).default(0),
        answers: Joi.array()
            .items(answerSchema)
            .min(2)
            .required()
            .messages({
                'array.min': 'Câu hỏi phải có ít nhất 2 đáp án',
                'any.required': 'Danh sách đáp án là bắt buộc',
            }),
    }),
};

const updateQuestion = {
    params: questionIdParam,
    body: Joi.object().keys({
        text: Joi.string().trim().messages({
            'string.empty': 'Nội dung câu hỏi không được để trống',
        }),
        type: Joi.string().valid('single', 'multiple').messages({
            'any.only': 'Loại câu hỏi không hợp lệ',
        }),
        points: Joi.number().integer().min(1).messages({
            'number.base': 'Điểm phải là số',
            'number.min': 'Điểm tối thiểu là 1',
        }),
        order: Joi.number().integer().min(0),
        answers: Joi.array().items(answerSchema).min(2).messages({
            'array.min': 'Câu hỏi phải có ít nhất 2 đáp án',
        }),
        isActive: Joi.boolean(),
    }).min(1).messages({
        'object.min': 'Cần ít nhất một trường để cập nhật',
    }),
};

const deleteQuestion = {
    params: questionIdParam,
};

const reorderQuestions = {
    params: quizIdParam,
    body: Joi.object().keys({
        orders: reorderSchema,
    }),
};

// ─── Quiz attempt ─────────────────────────────────────────────────────────────

const submitQuiz = {
    params: quizIdParam,
    body: Joi.object().keys({
        answers: Joi.array()
            .items(
                Joi.object().keys({
                    questionId: Joi.string().required().custom(objectId).messages({
                        'any.required': 'questionId là bắt buộc',
                    }),
                    selectedAnswerIds: Joi.array()
                        .items(Joi.string().custom(objectId))
                        .min(1)
                        .required()
                        .messages({
                            'array.min': 'Phải chọn ít nhất 1 đáp án',
                            'any.required': 'Đáp án đã chọn là bắt buộc',
                        }),
                })
            )
            .min(1)
            .required()
            .messages({
                'array.min': 'Phải trả lời ít nhất 1 câu hỏi',
                'any.required': 'Danh sách câu trả lời là bắt buộc',
            }),
    }),
};

const getMyAttempts = {
    params: quizIdParam,
    query: Joi.object().keys({ ...paginationQuery }),
};

const getAttemptsByCourse = {
    params: Joi.object().keys({
        courseId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'courseId không được để trống',
            'any.required': 'courseId là bắt buộc',
        }),
    }),
    query: Joi.object().keys({ ...paginationQuery }),
};

const getAttempt = {
    params: Joi.object().keys({
        attemptId: Joi.string().required().custom(objectId).messages({
            'string.empty': 'attemptId không được để trống',
            'any.required': 'attemptId là bắt buộc',
        }),
    }),
};

module.exports = {
    getQuizByLesson,
    getQuiz,
    getQuizWithQuestions,
    getQuizWithAnswers,
    createQuiz,
    updateQuiz,
    deleteQuiz,
    getQuestions,
    getQuestion,
    createQuestion,
    updateQuestion,
    deleteQuestion,
    reorderQuestions,
    submitQuiz,
    getMyAttempts,
    getAttemptsByCourse,
    getAttempt,
};