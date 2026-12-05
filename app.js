import 'dotenv/config';
import express from 'express';
import { createClient } from '@supabase/supabase-js';

const app = express();
app.use(express.json());

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);
const PUERTO = 3001;

// Obtener todos los usuarios
app.get('/usuarios', async (req, res) => {
  const { data, error } = await supabase.from('usuarios').select('*');
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// Obtener un usuario
app.get('/usuarios/:id', async (req, res) => {
  const { data, error } = await supabase
    .from('usuarios').select('*').eq('id', req.params.id).single();
  if (error) return res.status(404).json({ error: error.message });
  res.json(data);
});

// Crear usuario
app.post('/usuarios', async (req, res) => {
  const { nombre } = req.body;
  const { data, error } = await supabase
    .from('usuarios').insert({ nombre }).select();
  if (error) return res.status(500).json({ error: error.message });
  res.status(201).json(data);
});

// Actualizar usuario
app.put('/usuarios/:id', async (req, res) => {
  const { nombre } = req.body;
  const { data, error } = await supabase
    .from('usuarios').update({ nombre }).eq('id', req.params.id).select();
  if (error) return res.status(500).json({ error: error.message });
  res.json(data);
});

// Eliminar usuario
app.delete('/usuarios/:id', async (req, res) => {
  const { error } = await supabase
    .from('usuarios').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: error.message });
  res.json({ mensaje: 'Usuario eliminado' });
});

app.listen(PUERTO, () => {
  console.log(`Escuchamos la aplicación http://localhost:${PUERTO}`);
});