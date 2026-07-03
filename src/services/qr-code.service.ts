import qr from "qrcode-terminal";
import chalk from "chalk";

export class QRCodeService {
  public async generate(link: string, useTerminalMode: boolean): Promise<void> {
    return new Promise((resolve) => {
      qr.generate(link, { small: useTerminalMode }, (qrcode) => {
        console.log(chalk.green.bold("\n✨ QR Code gerado com sucesso:\n"));
        console.log(qrcode);
        resolve();
      });
    });
  }
}