import 'dotenv/config';
import { app } from './app.js';
import { env } from './config/env.js';

const PORT = Number(env.PORT) || 3333;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}/api/v1/health`);
});
