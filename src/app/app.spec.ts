import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('should render the page heading', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const h1 = fixture.nativeElement.querySelector('h1');
    expect(h1?.textContent).toContain('Carnet de missions');
  });

  it('should render a row per mission', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const rows = fixture.nativeElement.querySelectorAll('li.mission');
    expect(rows.length).toBeGreaterThan(0);
  });
});
