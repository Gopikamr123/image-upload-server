const express = require('express');
const multer = require('multer');
const { S3Client, PutObjectCommand } = require("@aws-sdk/client-s3");
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
// This allows us to run different instances on different ports later
const PORT = process.env.PORT || 3000;

// AWS S3 Setup
const s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
    }
});

// Multer settings: Memory storage and 2MB limit
const upload = multer({
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter(req, file, cb) {
        if (!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
            return cb(new Error('Only JPG/PNG images allowed'));
        }
        cb(undefined, true);
    }
});

app.post('/upload', upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).send({ error: "No file uploaded" });

    const fileName = `${uuidv4()}-${req.file.originalname}`;
    
    const params = {
        Bucket: process.env.S3_BUCKET_NAME,
        Key: fileName,
        Body: req.file.buffer,
        ContentType: req.file.mimetype
    };

    try {
        await s3.send(new PutObjectCommand(params));
        const url = `https://${process.env.S3_BUCKET_NAME}.s3.amazonaws.com/${fileName}`;
        console.log(`Server on port ${PORT} processed upload: ${fileName}`);
        res.status(200).send({ url });
    } catch (err) {
        res.status(500).send({ error: "S3 Upload Failed" });
    }
});

app.listen(PORT, () => console.log(`Backend instance running on port ${PORT}`));