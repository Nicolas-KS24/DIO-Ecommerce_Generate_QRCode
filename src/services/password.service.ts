import { env } from "../config/env.js";

export class PasswordService {
  private charPools = {
    uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    lowercase: "abcdefghijklmnopqrstuvwxyz",
    numbers: "0123456789",
    special: "!@#$%^&*()-_",
  };

  public async generatePassword(): Promise<string> {
    let allowedCharacters = "";
    const mandatoryCharacters: string[] = [];

    // Garante a inclusão obrigatória de pelo menos 1 caractere por tipo ativo
    if (env.UPPERCASE_LETTERS) {
      allowedCharacters += this.charPools.uppercase;
      mandatoryCharacters.push(this.getRandomChar(this.charPools.uppercase));
    }
    if (env.LOWERCASE_LETTERS) {
      allowedCharacters += this.charPools.lowercase;
      mandatoryCharacters.push(this.getRandomChar(this.charPools.lowercase));
    }
    if (env.NUMBERS) {
      allowedCharacters += this.charPools.numbers;
      mandatoryCharacters.push(this.getRandomChar(this.charPools.numbers));
    }
    if (env.SPECIAL_CHARACTERS) {
      allowedCharacters += this.charPools.special;
      mandatoryCharacters.push(this.getRandomChar(this.charPools.special));
    }

    // Fallback caso nenhuma opção esteja marcada no .env
    if (allowedCharacters.length === 0) {
      allowedCharacters = this.charPools.lowercase;
      mandatoryCharacters.push(this.getRandomChar(this.charPools.lowercase));
    }

    // Preenche o restante do tamanho solicitado no comprimento da senha
    const remainingLength = env.PASSWORD_LENGTH - mandatoryCharacters.length;
    for (let i = 0; i < remainingLength; i++) {
      mandatoryCharacters.push(this.getRandomChar(allowedCharacters));
    }

    // Embaralha o array final usando o algoritmo de Fisher-Yates
    return this.shuffleArray(mandatoryCharacters).join("");
  }

  private getRandomChar(pool: string): string {
    const index = Math.floor(Math.random() * pool.length);
    return pool[index] ?? "";
  }

  private shuffleArray(array: string[]): string[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const temp = array[i];
      if (temp !== undefined && array[j] !== undefined) {
        array[i] = array[j]!;
        array[j] = temp;
      }
    }
    return array;
  }
}