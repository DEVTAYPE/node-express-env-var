import { envVars } from "./config/envs";
import { Server } from "./presentation/server";

(() => {
  main();
})();

function main() {
  const server = new Server(envVars);
  server.start();
}
