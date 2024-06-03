import { app } from "./app";
import { PORT } from "./data";
import { ConnectionDB } from "./libs";

ConnectionDB();

app.listen(PORT, () => {
  console.log(``);
  console.log(`----`);
  console.log(``);
  console.log(`Api POS`);
  console.log(`Server running on port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
  console.log(``);
  console.log(`----`);
  console.log(``);
});
