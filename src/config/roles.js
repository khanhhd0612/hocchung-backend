const allRoles = {
    student: [
        'getCourses',
        'getCourse',
        'getPublicCourses',
        'checkCourseAccess',
        'getCategories',
        'getCategory',
        'enroll',
        'getEnrollments',
        'getCourseContent',
    ],
    instructor: [
        'getCourses',
        'getCourse',
        'getPublicCourses',
        'checkCourseAccess',
        'getCategories',
        'getCategory',
        'manageCourses',
        'manageCourseStatus',
        'enroll',
        'getEnrollments',
        'manageEnrollments',
        'getCourseContent',
        'manageSections',
    ],
    admin: [
        'getCourses',
        'getCourse',
        'getPublicCourses',
        'checkCourseAccess',
        'getCategories',
        'getCategory',
        'manageCourses',
        'manageCourseStatus',
        'hardDeleteCourse',
        'manageCategories',
        'manageUsers',
        'enroll',
        'getEnrollments',
        'manageEnrollments',
        'getCourseContent',
        'manageSections',
    ],
};

const roles = Object.keys(allRoles);
const roleRights = new Map(Object.entries(allRoles));

module.exports = {
    roles,
    roleRights,
};