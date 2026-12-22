import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { ButtonComponent } from './button.component';
import { ButtonVariant } from './models/button.models';

describe('ButtonComponent', () => {
	let component: ButtonComponent;
	let fixture: ComponentFixture<ButtonComponent>;
	let button: HTMLElement;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [ButtonComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(ButtonComponent);
		component = fixture.componentInstance;
		button = fixture.debugElement.query(By.css('button')).nativeElement;
		fixture.detectChanges();
	});

	it('should create button component', () => {
		expect(component).toBeTruthy();
	});

	it('should create primary button', () => {
		fixture.componentRef.setInput('variant', ButtonVariant.PRIMARY);
		fixture.detectChanges();

		expect(button.classList.contains('btn--primary')).toBe(true);
	});

	it('should create primary-outline button', () => {
		fixture.componentRef.setInput('variant', ButtonVariant.PRIMARY_OUTLINE);
		fixture.detectChanges();

		expect(button.classList.contains('btn--primary-outline')).toBe(true);
	});

	it('should create secondary button', () => {
		fixture.componentRef.setInput('variant', ButtonVariant.SECONDARY);
		fixture.detectChanges();

		expect(button.classList.contains('btn--secondary')).toBe(true);
	});

	it('should create secondary-outline button', () => {
		fixture.componentRef.setInput('variant', ButtonVariant.SECONDARY_OUTLINE);
		fixture.detectChanges();

		expect(button.classList.contains('btn--secondary-outline')).toBe(true);
	});

	it('should create icon button', () => {
		fixture.componentRef.setInput('variant', ButtonVariant.ICON);
		fixture.detectChanges();

		expect(button.classList.contains('btn--icon')).toBe(true);
	});
});
