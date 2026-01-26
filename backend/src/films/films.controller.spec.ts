import { Test, TestingModule } from '@nestjs/testing';
import { FilmsController } from './films.controller';
import { FilmsService } from './films.service';

describe('FilmsController', () => {
  let controller: FilmsController;
  let service: FilmsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FilmsController],
      providers: [FilmsService]
    })
      .overrideProvider(FilmsService)
      .useValue({
        findAll: jest.fn(),
        findSchedule: jest.fn(),
      })
      .compile();

    controller = module.get<FilmsController>(FilmsController);
    service = module.get<FilmsService>(FilmsService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('findAll() из контроллера вызывает findAll() из сервиса', () => {
    controller.findAll();
    expect(service.findAll).toHaveBeenCalled();
  });

  it('findSchedule() из контроллера вызывает findSchedule из сервиса', () => {
    controller.findSchedule("0");
    expect(service.findSchedule).toHaveBeenCalled();
  });
});
