require('dotenv').config({ silent: true });
const express = require('express');
const cors = require('cors');
const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcryptjs');
const db = require('./models');

const authRouter = require('./routes/auth');
const authorsRouter = require('./routes/authors');
const postsRouter = require('./routes/posts');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(passport.initialize());

passport.use(
  'local',
  new LocalStrategy(
    { usernameField: 'email', passwordField: 'password', session: false },
    async (email, password, done) => {
      try {
        const normalizedEmail = String(email).trim().toLowerCase();
        const user = await db.User.findOne({ where: { email: normalizedEmail } });

        if (!user) {
          return done(null, false, { message: 'Credenciales inválidas' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return done(null, false, { message: 'Credenciales inválidas' });
        }

        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);

app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API del Blog de Hybridge' });
});

app.use('/api', authRouter);
app.use('/authors', authorsRouter);
app.use('/posts', postsRouter);
app.use('/api/posts', postsRouter);

app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    error: err.message || 'Error interno del servidor',
  });
});

async function startServer() {
  try {
    await db.sequelize.authenticate();
    console.log('Conexión a PostgreSQL / Supabase establecida correctamente.');

    app.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar con la base de datos:', error.message);
    process.exit(1);
  }
}

startServer();

module.exports = app;
