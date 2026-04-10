import express from 'express';
import path from 'path';
import router from './routes/posts.js';
import { fileURLToPath } from 'url';
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = process.env.PORT || 8000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use('/api/posts', router);
app.use(express.static(path.join(__dirname, 'public')));

app .listen(port, () => {
    console.log(`Server is running on port ${port}`);
});