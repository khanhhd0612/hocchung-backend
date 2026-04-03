const express = require('express');
const router = express.Router();
const quizController = require('../../controllers/quiz.controller');
const quizValidation = require('../../validations/quiz.validation');
const validate = require('../../middlewares/validate');
const auth = require('../../middlewares/auth');

// Quiz

// Học viên lấy quiz theo bài học để làm bài (đáp án đúng bị ẩn)
router.get('/lessons/:lessonId/quiz', auth('takeQuiz'), validate(quizValidation.getQuizByLesson), quizController.getQuizByLesson);

// Instructor/admin lấy quiz kèm đáp án để quản lý
router.get('/:quizId/answers', auth('manageQuizzes'), validate(quizValidation.getQuizWithAnswers), quizController.getQuizWithAnswers);

// Học viên lấy quiz + câu hỏi (đáp án đúng ẩn) để bắt đầu làm
router.get('/:quizId/questions', auth('takeQuiz'), validate(quizValidation.getQuizWithQuestions), quizController.getQuizWithQuestions);

router.get('/:quizId', auth('takeQuiz'), validate(quizValidation.getQuiz), quizController.getQuiz);

router.post('/', auth('manageQuizzes'), validate(quizValidation.createQuiz), quizController.createQuiz);

router.patch('/:quizId', auth('manageQuizzes'), validate(quizValidation.updateQuiz), quizController.updateQuiz);

router.delete('/:quizId', auth('manageQuizzes'), validate(quizValidation.deleteQuiz), quizController.deleteQuiz);

//Question

// Lấy danh sách câu hỏi (instructor/admin — có đáp án đúng)
router.get('/:quizId/questions/manage', auth('manageQuizzes'), validate(quizValidation.getQuestions), quizController.getQuestions);

// Reorder câu hỏi — đặt trước /:questionId
router.patch('/:quizId/questions/reorder', auth('manageQuizzes'), validate(quizValidation.reorderQuestions), quizController.reorderQuestions);

router.post('/questions', auth('manageQuizzes'), validate(quizValidation.createQuestion), quizController.createQuestion);

router.get('/questions/:questionId', auth('manageQuizzes'), validate(quizValidation.getQuestion), quizController.getQuestion);

router.patch('/questions/:questionId', auth('manageQuizzes'), validate(quizValidation.updateQuestion), quizController.updateQuestion);

router.delete('/questions/:questionId', auth('manageQuizzes'), validate(quizValidation.deleteQuestion), quizController.deleteQuestion);

//Quiz attempt

// Học viên nộp bài
router.post('/:quizId/submit', auth('takeQuiz'), validate(quizValidation.submitQuiz), quizController.submitQuiz);

// Học viên xem lịch sử làm bài của mình
router.get('/:quizId/attempts/me', auth('takeQuiz'), validate(quizValidation.getMyAttempts), quizController.getMyAttempts);

// Instructor/admin xem tất cả lần làm bài theo khoá học
router.get('/attempts/course/:courseId', auth('manageQuizzes'), validate(quizValidation.getAttemptsByCourse), quizController.getAttemptsByCourse);

// Xem chi tiết 1 lần làm bài
router.get('/attempts/:attemptId', auth('takeQuiz'), validate(quizValidation.getAttempt), quizController.getAttempt);

module.exports = router;