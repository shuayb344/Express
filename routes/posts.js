const e = require('express');
const express = require('express');
const router = express.Router();
const posts = [
    { id: 1, title: 'First Post', content: 'This is the first post.' },
    { id: 2, title: 'Second Post', content: 'This is the second post.' },
    { id: 3, title: 'Third Post', content: 'This is the third post.' }
];

router.get('/', (req,res)=>{
  const limit = parseInt(req.query.limit);
  if (limit && !isNaN(limit)) {
    return res.json(posts.slice(0, limit));
  }
  res.json(posts);
  
})

router.get('/:id', (req,res)=>{
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  res.json(post);
})

module.exports = router;