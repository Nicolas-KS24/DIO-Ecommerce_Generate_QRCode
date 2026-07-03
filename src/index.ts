import "dotenv/config";

import { MainController } from "./controllers/main.controller.js";
import chalk from "chalk";

async function main() {
  const controller = new MainController();
  await controller.startMenu();
}

main().catch((error: unknown) => {
  if (error instanceof Error && error.message.includes("User force closed")) {
    console.log(chalk.red("\n\n⚠️ Operação cancelada pelo utilizador (Ctrl+C)."));
  } else {
    console.error(chalk.red.bold("\n💥 Ocorreu um erro crítico no sistema:"), error);
  }
  process.exit(1);
});