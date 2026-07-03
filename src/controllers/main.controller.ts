import { select, input } from "@inquirer/prompts";
import chalk from "chalk";
import { QRCodeService } from "../services/qr-code.service.js";
import { PasswordService } from "../services/password.service.js";

// IMPORTANTE: Importando as funções visuais da camada de View
import { renderHeader } from "../view/menu.view.js";
import { displayGeneratedPassword } from "../view/password.view.js"

export class MainController {
  private qrcodeService: QRCodeService;
  private passwordService: PasswordService;

  constructor() {
    this.qrcodeService = new QRCodeService();
    this.passwordService = new PasswordService();
  }

  public async startMenu(): Promise<void> {
    // 🏛️ VIEW APLICADA: Chama a view para limpar a tela e desenhar o cabeçalho
    renderHeader();

    const choice = await select({
      message: chalk.yellow.bold("Escolha a ferramenta que deseja executar:"),
      choices: [
        { name: "1. Gerador de QR CODE", value: "qrcode" },
        { name: "2. Gerador de PASSWORD Segura", value: "password" },
        { name: "3. Sair do programa", value: "exit" },
      ],
    });

    switch (choice) {
      case "qrcode":
        await this.handleQRCodeFlow();
        break;
      case "password":
        await this.handlePasswordFlow();
        break;
      case "exit":
        console.log(chalk.gray("\nAplicativo encerrado graciosamente."));
        process.exit(0);
    }
  }

  private async handleQRCodeFlow(): Promise<void> {
    const urlLink = await input({
      message: chalk.yellow("Digite o link de destino para o QR CODE:"),
      validate: (value) => (value.trim().length > 0 ? true : "O link não pode estar vazio!"),
    });

    const renderType = await select({
      message: chalk.yellow("Escolha o estilo de renderização:"),
      choices: [
        { name: "Modo Tradicional (Grande)", value: false },
        { name: "Modo Terminal Otimizado (Compacto)", value: true },
      ],
    });

    await this.qrcodeService.generate(urlLink, renderType);
  }

  private async handlePasswordFlow(): Promise<void> {
    console.log(chalk.gray("\nGerando senha com base nas diretrizes do arquivo .env..."));
    
    // O controller pede o dado bruto para o Service
    const securePassword = await this.passwordService.generatePassword();
    
    // 🏛️ VIEW APLICADA: O controller passa o dado bruto para a View renderizar na tela
    displayGeneratedPassword(securePassword);
  }
}