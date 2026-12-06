
const fs = require('fs');
const path = require('path');

const uploadDirectory = path.join(__dirname, '../uploads');

const deletePicture = async (picturePath) => {
    if (!picturePath) {
        return;
    }

    const validPath = /^\/uploads\/[a-f0-9-]{36}\.(jpg|png|webp)$/i;

    if (!validPath.test(picturePath)) {
        return;
    }

    const filename = path.basename(picturePath);
    const filePath = path.join(uploadDirectory, filename);

    try {
        await fs.promises.unlink(filePath);
    } catch (error) {
        if (error.code !== 'ENOENT') {
            console.error('Unable to delete profile picture');
        }
    }
};

module.exports = {
    deletePicture
};
