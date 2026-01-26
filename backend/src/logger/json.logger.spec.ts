import { JsonLogger } from "./json.logger";

describe('JsonLogger test', () => {

  let logger: JsonLogger;

  beforeEach(() => {
    logger = new JsonLogger();
  });

  it('should be defined', () => {
    expect(logger).toBeDefined();
  });

  it('Формат log сообщения', () => {
    const mock = generateErrorMock('log', 'log message test', null);

    jest
      .spyOn(logger, 'log')
      .mockImplementation((message, optionalParams) =>
        logger.formatMessage('log', message, optionalParams),
      );
    expect(logger.log('log message test')).toEqual(
      JSON.stringify(mock),
    );
  });

  it('Формат error сообщения', () => {
    const mock = generateErrorMock('error', 'error message test', null);

    jest
      .spyOn(logger, 'error')
      .mockImplementation((message, optionalParams) =>
        logger.formatMessage('error', message, optionalParams),
      );
    expect(logger.error('error message test')).toEqual(
      JSON.stringify(mock),
    );
  });

  it('Формат warn сообщения', () => {
    const mock = generateErrorMock('warn', 'warn message test', null);

    jest
      .spyOn(logger, 'warn')
      .mockImplementation((message, optionalParams) =>
        logger.formatMessage('warn', message, optionalParams),
      );
    expect(logger.warn('warn message test')).toEqual(
      JSON.stringify(mock),
    );
  });

  it('Формат debug сообщения', () => {
    const mock = generateErrorMock('debug', 'debug message test', null);

    jest
      .spyOn(logger, 'debug')
      .mockImplementation((message, optionalParams) =>
        logger.formatMessage('debug', message, optionalParams),
      );
    expect(logger.debug('debug message test')).toEqual(
      JSON.stringify(mock),
    );
  });

  it('Формат verbose сообщения', () => {
    const mock = generateErrorMock('verbose', 'verbose message test', null);

    jest
      .spyOn(logger, 'verbose')
      .mockImplementation((message, optionalParams) =>
        logger.formatMessage('verbose', message, optionalParams),
      );
    expect(logger.verbose('verbose message test')).toEqual(
      JSON.stringify(mock),
    );
  });

  it('Формат fatal сообщения', () => {
    const mock = generateErrorMock('fatal', 'fatal message test', null);

    jest
      .spyOn(logger, 'fatal')
      .mockImplementation((message, optionalParams) =>
        logger.formatMessage('fatal', message, optionalParams),
      );
    expect(logger.fatal('fatal message test')).toEqual(
      JSON.stringify(mock),
    );
  });

  function generateErrorMock(level: string, message: string, ...optionalParams: any[]) {
    return {
      level,
      message,
      optionalParams
    }
  }

});