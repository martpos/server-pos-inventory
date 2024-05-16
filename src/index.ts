import { app } from "./app";
import { PORT } from "./data";
import { ConnectionDB } from "./libs";

ConnectionDB();

app.listen(PORT, () => {
  console.log(`Server on port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
});
