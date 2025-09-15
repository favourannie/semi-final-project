const { register, getAll } = require("../controllers/userController")
const uploads = require("../middleware/multer")
const router = require("express").Router()

router.post("/register", uploads.single("profilePicture"),  register)
router.get("/users", getAll)

module.exports = router