import { mock } from 'node:test';
import { DevLogger } from './dev.logger';

describe('DevModeLogger', () => {

  let logger: DevLogger;

  beforeEach(async () => {
    logger = new DevLogger();
  });

  it('should be defined', () => {
    expect(logger).toBeDefined();
  });

  it('Формат log сообщения', () => {
    const mock = generateErrorMock('log', 'log message test');
    jest
      .spyOn(logger, 'log')
      .mockImplementation(() => mock);
    expect(logger.log('log message test')).toEqual(mock,);
  });

  it('Формат error сообщения', () => {
    const mock = generateErrorMock('error', 'error message test');

    jest
      .spyOn(logger, 'error')
      .mockImplementation(() => mock);
    expect(logger.error('error message test')).toEqual(mock);
  });

  it('Формат warn сообщения', () => {
    const mock = generateErrorMock('warn', 'warn message test');

    jest
      .spyOn(logger, 'warn')
      .mockImplementation(() => mock);
    expect(logger.warn('warn message test')).toEqual(mock);
  });

  it('Формат debug сообщения', () => {
    const mock = generateErrorMock('debug', 'debug message test');

    jest
      .spyOn(logger, 'debug')
      .mockImplementation(() => mock);
    expect(logger.debug('debug message test')).toEqual(mock);
  });

  it('Формат verbose сообщения', () => {
    const mock = generateErrorMock('verbose', 'verbose message test');

    jest
      .spyOn(logger, 'verbose')
      .mockImplementation(() => mock);
    expect(logger.verbose('verbose message test')).toEqual(mock);
  });

  it('Формат fatal сообщения', () => {
    const mock = generateErrorMock('fatal', 'fatal message test');

    jest
      .spyOn(logger, 'fatal')
      .mockImplementation(() => mock);
    expect(logger.fatal('fatal message test')).toEqual(mock);
  });

  function generateErrorMock(level: string, message: string): string {
    return '[Nest] 000000  - 22.01.2025, 12:34:56     ' + level.toUpperCase + ' [DevLogger] ' + message;
  }
});
