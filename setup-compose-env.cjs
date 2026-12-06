const fs = require('fs');
const crypto = require('crypto');
const path = require('path');

const envPath = path.join(__dirname, '.env');

if (fs.existsSync(envPath)) {
    console.log('.env already exists. No changes made.');
    process.exit(0);
}

const generateSecret = (size = 32) => {
    return crypto.randomBytes(size).toString('hex');
};

const content = [
    'MONGO_USERNAME=employeehub_admin',
    `MONGO_PASSWORD=${generateSecret()}`,
    '',
    'MONGO_EXPRESS_USERNAME=admin',
    `MONGO_EXPRESS_PASSWORD=${generateSecret()}`,
    '',
    `JWT_SECRET=${generateSecret(64)}`,
    '',
    'CORS_ORIGIN=http://localhost:3000',
    'VITE_API_URL=http://localhost:5000/api/v1'
].join('\n');

fs.writeFileSync(envPath, content + '\n', {
    mode: 0o600,
    flag: 'wx'
});

console.log('Docker environment configured successfully.');
console.log('Keep your .env file private.');
