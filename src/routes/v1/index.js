const express = require('express');
const authRoute = require('./auth.route');
const coursesRoute = require('./courses.route');
const categoryRoute = require('./category.route');
const enrollmentRoute = require('./enrollment.route');
const sectionRoute = require('./section.route');
const quizRoute = require('./quiz.route');

const router = express.Router();

const defaultRoutes = [
    { path: '/auth', route: authRoute },
    { path: '/courses', route: coursesRoute },
    { path: '/categories', route: categoryRoute },
    { path: '/enrollments', route: enrollmentRoute },
    { path: '/content', route: sectionRoute },
    { path: '/quizzes', route: quizRoute },
];

defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});

module.exports = router;