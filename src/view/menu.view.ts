import chalk from "chalk";

export function renderHeader(): void {
  console.clear();
  console.log(chalk.cyan.bold("====================================="));
  console.log(chalk.cyan.bold("    KIT DE UTILITÁRIOS E-COMMERCE    "));
  console.log(chalk.cyan.bold("=====================================\n"));
}