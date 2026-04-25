const express = require("express");
const cors = require("cors");
const app = express();

const authRoute = require("./routes/authRoute");

const heroRoutes = require('./routes/hero.routes')
const courseRoutes  = require('./routes/course.routes')
const teacherRoutes = require('./routes/teacher.routes')
const reviewRoutes = require('./routes/review.routes')
const contactRoutes = require('./routes/contact.routes')
const enrollmentRoutes = require('./routes/enrollment.routes')
// 
const adminHero = require('./routes/admin/admin.hero.routes')
const adminCourseRoutes  = require('./routes/admin/admin.course.routes')
const adminTeacherRoutes = require('./routes/admin/admin.teacher.routes')
const adminReviewRoutes = require('./routes/admin/admin.review.routes')
const adminContactRoutes = require('./routes/admin/admin.contact.routes')
const adminEnrollmentsRoutes = require('./routes/admin/admin.enrollment.routes')
const adminUsersRoutes = require('./routes/admin/admin.user.routes')

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//auth
app.use("/api/auth", authRoute);

//public
app.use('/hero', heroRoutes)
app.use('/courses', courseRoutes)
app.use('/teachers', teacherRoutes)
app.use('/reviews', reviewRoutes)
app.use('/contacts', contactRoutes)
app.use('/enrollments', enrollmentRoutes)

//admin 
app.use('/admin/hero', adminHero)
app.use('/admin/course', adminCourseRoutes)
app.use('/admin/teacher', adminTeacherRoutes)
app.use('/admin/reviews', adminReviewRoutes)
app.use('/admin/contacts', adminContactRoutes)
app.use('/admin/enrollments', adminEnrollmentsRoutes)
app.use('/admin/users', adminUsersRoutes)

module.exports = app;