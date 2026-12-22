import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { LogotypeComponent } from './logotype.component';
import { LogotypeVersion } from './models/logotype.models';

describe('LogotypeComponent', () => {
	let component: LogotypeComponent;
	let fixture: ComponentFixture<LogotypeComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [LogotypeComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(LogotypeComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create LogotypeComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should create small version of LogotypeComponent', () => {
		fixture.componentRef.setInput('version', LogotypeVersion.SMALL);
		fixture.detectChanges();

		const logotype: HTMLElement = fixture.debugElement.query(By.css('.logotype')).nativeElement;

		expect(logotype.classList.contains('logotype')).toBe(true);
		expect(logotype.classList.contains('logotype__small')).toBe(true);
	});

	it('should create default version of LogotypeComponent', () => {
		const logotype: HTMLElement = fixture.debugElement.query(By.css('.logotype')).nativeElement;

		expect(logotype.classList.contains('logotype')).toBe(true);
		expect(logotype.classList.contains('logotype__small')).toBe(false);
	});
});
