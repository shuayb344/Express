import express from 'express';
import path from 'path';
import posts from './routes/posts.js';
import logger from './middleware/logger.js';
import ErrorHandler from './middleware/errorhandler.js';
import { fileURLToPath } from 'url';
import notFound from './middleware/notFound.js';
const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const port = process.env.PORT || 8000;



app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(logger);


app.use(express.static(path.join(__dirname, 'public')));
app.use('/api/posts', posts);
app.use(notFound);
app.use(ErrorHandler);

app .listen(port, () => {
    console.log(`Server is running on port ${port}`);
});