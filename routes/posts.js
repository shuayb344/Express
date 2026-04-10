import express from 'express';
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

router.post('/', (req,res)=>{
  const title = req.body.title;
  const content = req.body.content;
  if (!title || !content) {
    return res.status(400).json({ error: 'Title and content are required' });
  }
  const newPost = {
    id: posts.length + 1,
    title,
    content
  };
  posts.push(newPost);
  res.status(201).json(posts);
})
router.put('/:id',(req,res)=>{
  const postId = parseInt(req.params.id);
  const post = posts.find(p => p.id === postId);
  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }
  const title = req.body.title;
  const content = req.body.content;
  if (title) {
    post.title = title;
  }
  if (content) {
    post.content = content;
  }
  res.json(post);
})

router.delete('/:id',(req,res)=>{
  const postId = parseInt(req.params.id);
  const postIndex = posts.findIndex(p => p.id === postId);
  if (postIndex === -1) {
    return res.status(404).json({ error: 'Post not found' });
  }
  posts.splice(postIndex, 1);
  res.json({ message: 'Post deleted successfully' });
})

export default router;