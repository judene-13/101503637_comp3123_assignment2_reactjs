
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const uploadDirectory = path.join(__dirname, '../uploads');

fs.mkdirSync(uploadDirectory, { recursive: true });

const allowedTypes = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp'
};

const storage = multer.memoryStorage();

const upload = multer({
    storage: storage,

    limits: {
        fileSize: 2 * 1024 * 1024,
        files: 1,
        fields: 10,
        fieldSize: 10240
    },

    fileFilter: (req, file, callback) => {
        if (!allowedTypes[file.mimetype]) {
            return callback(
                new Error('Only JPEG, PNG and WebP images are allowed')
            );
        }

        callback(null, true);
    }
});

const isValidImage = (buffer, mimeType) => {
    if (mimeType === 'image/jpeg') {
        return buffer.length >= 3 &&
            buffer[0] === 0xff &&
            buffer[1] === 0xd8 &&
            buffer[2] === 0xff;
    }

    if (mimeType === 'image/png') {
        const signature = Buffer.from([
            137, 80, 78, 71, 13, 10, 26, 10
        ]);

        return buffer.length >= 8 &&
            buffer.subarray(0, 8).equals(signature);
    }

    if (mimeType === 'image/webp') {
        return buffer.length >= 12 &&
            buffer.toString('ascii', 0, 4) === 'RIFF' &&
            buffer.toString('ascii', 8, 12) === 'WEBP';
    }

    return false;
};

const uploadPicture = (req, res, next) => {
    upload.single('profile_picture')(req, res, (error) => {
        if (error) {
            if (error.code === 'LIMIT_FILE_SIZE') {
                return res.status(400).json({
                    message: 'Profile picture must not exceed 2 MB'
                });
            }

            return res.status(400).json({
                message: error.message
            });
        }

        if (req.file && !isValidImage(
            req.file.buffer,
            req.file.mimetype
        )) {
            return res.status(400).json({
                message: 'Invalid image file'
            });
        }

        next();
    });
};

const savePicture = async (file) => {
    const extension = allowedTypes[file.mimetype];
    const filename = crypto.randomUUID() + extension;
    const filePath = path.join(uploadDirectory, filename);

    await fs.promises.writeFile(filePath, file.buffer, {
        flag: 'wx'
    });

    return '/uploads/' + filename;
};

module.exports = {
    uploadPicture,
    savePicture
};
