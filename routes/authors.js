const express = require('express');
const { Author } = require('../models');
const { authenticateJwt } = require('../middlewares/auth');

const router = express.Router();

// Crear autor (protegido)
router.post('/', authenticateJwt, async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ error: 'El campo name es obligatorio.' });
    }
    const author = await Author.create({ name });
    res.status(201).json(author);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el autor.', detalle: error.message });
  }
});

// Editar autor (protegido)
router.put('/:id', authenticateJwt, async (req, res) => {
  try {
    const { name } = req.body;
    const author = await Author.findByPk(req.params.id);
    if (!author) {
      return res.status(404).json({ error: 'Autor no encontrado.' });
    }
    await author.update({ name: name !== undefined ? name : author.name });
    res.json({ message: 'Autor actualizado correctamente.', author });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el autor.', detalle: error.message });
  }
});

// Eliminar autor (protegido)
router.delete('/:id', authenticateJwt, async (req, res) => {
  try {
    const author = await Author.findByPk(req.params.id);
    if (!author) {
      return res.status(404).json({ error: 'Autor no encontrado.' });
    }
    await author.destroy();
    res.json({ message: 'Autor eliminado correctamente.' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el autor.', detalle: error.message });
  }
});

module.exports = router;