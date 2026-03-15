import express from 'express';
import cors from 'cors';
import usuarioRoutes from './routes/usuarioRoutes.js';
import areaRoutes from './routes/areaRoutes.js';
import chatAreaRoutes from './routes/chatAreaRoutes.js';
import actividadRoutes from './routes/actividadRoutes.js'
import rolRoutes from './routes/rolRoutes.js'
import almacenamientoRoutes from './routes/almacenamientoRoutes.js'
import documentacionRoutes from './routes/documentacionRoutes.js'
import productividadRoutes from './routes/productividadRoutes.js'
import materialRoutes from './routes/materialRoutes.js'
import herramientaRoutes from './routes/herramientaRoutes.js'
import asistenciaRoutes from './routes/asistenciaRoutes.js'
import eventoRoutes from './routes/eventoRoutes.js'
const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/areas', areaRoutes);
app.use('/api/chat-area', chatAreaRoutes);
app.use('/uploads', express.static('uploads'))
app.use('/api/actividades', actividadRoutes)
app.use('/api/roles', rolRoutes)
app.use('/api/almacenamiento', almacenamientoRoutes)
app.use('/api/documentacion', documentacionRoutes)
app.use('/api/productividad', productividadRoutes)
app.use('/api/materiales', materialRoutes)
app.use('/api/herramientas', herramientaRoutes)
app.use('/api/asistencias',asistenciaRoutes)
app.use('/api/eventos', eventoRoutes)
export default app;