require('dotenv').config({ silent: true });
const express = require('express');
const cors = require('cors');
const { passport } = require('./middlewares/auth');
const authRouter = require('./routes/auth');
const authorsRouter = require('./routes/authors');
const postsRouter = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

app.use('/api', authRouter);
app.use('/authors', authorsRouter);
app.use('/posts', postsRouter);

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: err.message || 'Error interno del servidor',
  });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

module.exports = app;
