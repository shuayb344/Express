import express from 'express';
import path from 'path';
import router from './routes/posts.js';
import { fileURLToPath } from 'url';
const app = express();
const __dirname = fileURLToPath(import.meta.url);
app.use('/api/posts', router);
const port = process.env.PORT || 8000;

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});