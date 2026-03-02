export interface TelegramConfig {
  botUrl?: string;
  botNickname?: string;
  botToken?: string;
}

export interface TelegramLogger {
  logger: TelegramConfig;
  report: TelegramConfig;
}
