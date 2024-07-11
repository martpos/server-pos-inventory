import { app } from './app';
import { PORT } from './data';
import { ConnectionDB } from './libs';
import "../types"

const startServer = (port: number) => {
  app
    .listen(port, () => {
      console.log(``);
      console.log(`----`);
      console.log(``);
      console.log(`Api POS`);
      console.log(`Server running on port ${port}`);
      console.log(`http://localhost:${port}`);
      console.log(``);
      console.log(`----`);
      console.log(``);
    })
    .on('error', (error: any) => {
      if (error?.code === 'EADDRINUSE') {
        console.warn(`Port ${port} is already in use. Trying another port...`);
        startServer(port + 1);
      } else {
        console.error('Error starting server:', error);
      }
    });
};

ConnectionDB();

startServer(PORT as number);
