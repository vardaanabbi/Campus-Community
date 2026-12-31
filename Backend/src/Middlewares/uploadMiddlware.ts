import multer from "multer"

const storage = multer.memoryStorage()

const fileFilter: multer.Options["fileFilter"] = (req, file, callback) => {
    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
    if (allowedTypes.includes(file.mimetype)) {
        callback(null, true)
    }
    else {
        callback(new Error("only jpeg , png and webp are allowed"));
    }
}

export const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: { fileSize: 5 * 1024 * 1024, files: 1 }
});

