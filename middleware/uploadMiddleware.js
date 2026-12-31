const multer = require("multer");
const path = require("path");

// Set where images will be stored
const storage = multer.diskStorage({
   // destination tells Multer which folder to save uploaded files into
  destination: function (req, file, cb) {
    cb(null, "./public/uploads");
    // if no error so it is null save to uploadss folder
  },
  filename: function (req, file, cb) {
    //unqie name for files ot prevent overwriting
    const uniqueName = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, uniqueName + path.extname(file.originalname));
  }
});

// Only accept images
const fileFilter = function (req, file, cb) {
  const allowedTypes = ["image/jpeg", "image/png", "image/jpg"];
  if (allowedTypes.includes(file.mimetype)) {
    //mimetype is a property of multer
    cb(null, true);
  } else {
    cb(new Error("Only .jpg, .jpeg, .png files are allowed"), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter
});

module.exports = upload;
