import { transports, format } from 'winston';
import { utilities as nestWinstonModuleUtilities } from 'nest-winston';

export const LoggerFactory = (appName: string) => {
  let consoleFormat;

  const LogLevel = process.env.LOG_LEVEL || 'error';
  const USE_JSON_LOGGER = process.env.USE_JSON_LOGGER;

  if (USE_JSON_LOGGER === 'true') {
    consoleFormat = format.combine(
      format.ms(),
      format.timestamp(),
      format.json(),
    );
  } else {
    consoleFormat = format.combine(
      format.label(),
      format.align(),
      format.timestamp(),
      format.ms(),
      format.errors({ stack: true }),
      nestWinstonModuleUtilities.format.nestLike(appName, {
        colors: true,
        prettyPrint: true,
        processId: true,
        appName: true,
      }),
    );
  }

  return {
    level: LogLevel,
    transports: [
      new transports.Console({
        format: consoleFormat,
      }),
    ],
  };
};
