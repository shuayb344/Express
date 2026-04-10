const express = require('express');
const app = express();
const path = require('path');
const postsRouter = require('./routes/posts');

app.use('/api/posts', postsRouter);
const port = process.env.PORT || 8000;

app.use(express.static(path.join(__dirname, 'public')));

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});