const multer = require('multer')
const storage = multer.memoryStorage()
const update = multer({storage: storage})


module.exports = update;