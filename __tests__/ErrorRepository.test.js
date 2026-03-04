import ErrorRepository from '../src/ErrorRepository.js';

describe('ErrorRepository class', () => {
  let errorRepo;

  beforeEach(() => {
    errorRepo = new ErrorRepository();
  });

  test('should return correct error message for existing code', () => {
    expect(errorRepo.translate(400)).toBe('Bad Request');
    expect(errorRepo.translate(401)).toBe('Unauthorized');
    expect(errorRepo.translate(403)).toBe('Forbidden');
    expect(errorRepo.translate(404)).toBe('Not Found');
    expect(errorRepo.translate(500)).toBe('Internal Server Error');
    expect(errorRepo.translate(502)).toBe('Bad Gateway');
    expect(errorRepo.translate(503)).toBe('Service Unavailable');
  });

  test('should return "Unknown error" for non-existent code', () => {
    expect(errorRepo.translate(999)).toBe('Unknown error');
    expect(errorRepo.translate(1000)).toBe('Unknown error');
    expect(errorRepo.translate(-1)).toBe('Unknown error');
  });

  test('should handle edge cases', () => {
    expect(errorRepo.translate(0)).toBe('Unknown error');
    expect(errorRepo.translate(NaN)).toBe('Unknown error');
  });
});
