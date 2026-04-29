import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideZonelessChangeDetection } from '@angular/core';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should have title "Desafio Attus"', () => {
    const fixture = TestBed.createComponent(App);
    const component = fixture.componentInstance;
    // @ts-expect-error - acessando propriedade protected para teste
    expect(component.title).toBe('Desafio Attus');
  });
});
