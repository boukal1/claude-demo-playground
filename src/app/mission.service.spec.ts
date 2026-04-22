import { TestBed } from '@angular/core/testing';
import { MissionService } from './mission.service';

describe('MissionService', () => {
  let service: MissionService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MissionService);
  });

  it('should start with a non-empty list of missions', () => {
    expect(service.missions().length).toBeGreaterThan(0);
  });

  it('toggleComplete should flip the status on the matching mission', () => {
    const first = service.missions()[0];
    const expectedStatus = first.status === 'done' ? 'active' : 'done';

    service.toggleComplete(first.id);
    const updated = service.missions().find((m) => m.id === first.id);

    expect(updated?.status).toBe(expectedStatus);
  });

  it('toggleComplete should return a new array reference (immutability)', () => {
    const before = service.missions();
    const first = before[0];

    service.toggleComplete(first.id);
    const after = service.missions();

    expect(after).not.toBe(before);
  });

  it('toggleComplete on an unknown id should not change the list', () => {
    const before = service.missions();
    service.toggleComplete('does-not-exist');
    expect(service.missions()).toBe(before);
  });
});
