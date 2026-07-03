import chalk from "chalk";

export function displayGeneratedPassword(password: string): void {
  console.log(chalk.green.bold("\n🔑 Senha gerada com sucesso:"));
  console.log(chalk.white.bgBlack(` ${password} `));
}