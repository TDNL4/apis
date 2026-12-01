// routes/posts.js
const express = require('express');
const router = express.Router();
const { Post, Author } = require('../models');

// POST /api/posts
router.post('/api/posts', async (req, res) => {
  try {
    const { title, content, authorId } = req.body;

    if (!title || !content || !authorId) {
      return res.status(400).json({ error: 'title, content y authorId son obligatorios' });
    }

    const newPost = await Post.create({ title, content, authorId });
    return res.status(201).json(newPost);
  } catch (error) {
    return res.status(500).json({ error: 'Error al crear la publicación', details: error.message });
  }
});

// GET /api/posts
router.get('/api/posts', async (req, res) => {
  try {
    const posts = await Post.findAll({ include: Author });
    return res.json(posts);
  } catch (error) {
    return res.status(500).json({ error: 'Error al obtener las publicaciones', details: error.message });
  }
});

// GET /api/posts/:id
router.get('/api/posts/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id, { include: Author });

    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }

    return res.json(post);
  } catch (error) {
    return res.status(500).json({ error: 'Error al obtener la publicación', details: error.message });
  }
});

// PUT /api/posts/:id
router.put('/api/posts/:id', async (req, res) => {
  try {
    const { title, content, authorId } = req.body;
    const post = await Post.findByPk(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }

    await post.update({
      title: title ?? post.title,
      content: content ?? post.content,
      authorId: authorId ?? post.authorId
    });

    return res.json(post);
  } catch (error) {
    return res.status(500).json({ error: 'Error al actualizar la publicación', details: error.message });
  }
});

// DELETE /api/posts/:id
router.delete('/api/posts/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);

    if (!post) {
      return res.status(404).json({ error: 'Publicación no encontrada' });
    }

    await post.destroy();
    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: 'Error al eliminar la publicación', details: error.message });
  }
});

module.exports = router;