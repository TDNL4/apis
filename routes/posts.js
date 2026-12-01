const express = require('express');
const { Post } = require('../models');
const { authenticateJwt } = require('../middlewares/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const posts = await Post.findAll();
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los posts.', detalle: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post no encontrado.' });
    }
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los posts.', detalle: error.message });
  }
});

// Crear post (protegido)
router.post('/', authenticateJwt, async (req, res) => {
  try {
    const { title, content, authorId } = req.body;
    if (!title || !content || !authorId) {
      return res.status(400).json({ error: 'Los campos title, content y authorId son obligatorios.' });
    }
    const newPost = await Post.create({
      title,
      content,
      authorId: parseInt(authorId, 10),
    });
    res.status(201).json(newPost);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el post.', detalle: error.message });
  }
});

// Editar post (protegido)
router.put('/:id', authenticateJwt, async (req, res) => {
  try {
    const { title, content, authorId } = req.body;
    const post = await Post.findByPk(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post no encontrado.' });
    }
    await post.update({
      title: title !== undefined ? title : post.title,
      content: content !== undefined ? content : post.content,
      authorId: authorId !== undefined ? parseInt(authorId, 10) : post.authorId,
    });
    res.json({ message: 'Post actualizado correctamente.', post });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el post.', detalle: error.message });
  }
});

// Eliminar post (protegido)
router.delete('/:id', authenticateJwt, async (req, res) => {
  try {
    const post = await Post.findByPk(req.params.id);
    if (!post) {
      return res.status(404).json({ error: 'Post no encontrado.' });
    }
    await post.destroy();
    res.json({ message: 'Post eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el post.', detalle: error.message });
  }
});

module.exports = router;