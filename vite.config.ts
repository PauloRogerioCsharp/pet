import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Caminhos relativos: o build abre em qualquer pasta de um servidor estático.
  base: './',
  plugins: [react()],
  // Folga para máquina ocupada: os testes da página montam a landing inteira.
  test: { include: ['src/testes/**/*.test.{ts,tsx}'], testTimeout: 20_000 },
});
