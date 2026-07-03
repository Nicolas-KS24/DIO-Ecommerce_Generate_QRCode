import { z } from "zod";

// Helper para converter as strings textuais do .env em booleanos reais
const stringToBoolean = z
  .enum(["true", "false"])
  .transform((val) => val === "true");

const envSchema = z.object({
  UPPERCASE_LETTERS: stringToBoolean,
  LOWERCASE_LETTERS: stringToBoolean,
  NUMBERS: stringToBoolean,
  SPECIAL_CHARACTERS: stringToBoolean,
  PASSWORD_LENGTH: z.coerce.number().min(4).max(64).default(12),
});

// Faz o parse automático das propriedades do process.env
export const env = envSchema.parse(process.env);