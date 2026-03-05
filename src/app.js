import express from 'express'
import session from "express-session"
import router from './routers/routes.js'

//configure Express.js app
const app = express()

// create express app...
app.use(session({
 secret: process.env.SESSION_SECRET,
 resave: true,
 saveUninitialized: true
}))

// Enable sessions FIRST
app.use(session({
 secret: process.env.SESSION_SECRET,
 resave: false,
 saveUninitialized: false
}))

// Attach user to every request SECOND
app.use((req, res, next) => {
 if (req.session.user) {
  req.user = req.session.user
 } else {
  req.user = null
 }
 next()
})

//view engine
app.set("view engine", "ejs")
app.set("views", "src/views")

//static directories
app.use(express.static('public'))

//middleware
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

//routers
app.use("/", router)
export default app