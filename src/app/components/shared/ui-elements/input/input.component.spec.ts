import { beforeEach, describe, expect, it } from 'vitest';
import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { InputComponent } from './input.component';

describe('InputComponent', () => {
	let component: InputComponent;
	let fixture: ComponentFixture<InputComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [InputComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(InputComponent);
		component = fixture.componentInstance;
		component.disabled = false;
		fixture.detectChanges();
	});

	it('should create InputComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should set value from input', () => {
		const value = 'Test value';
		component.writeValue(value);

		expect(component.value).toEqual(value);
	});

	it('should set label for input', () => {
		const label = 'Test label';
		fixture.componentRef.setInput('label', label);
		fixture.detectChanges();

		const textareaLabel = fixture.debugElement.query(By.css('.input-label'));

		expect(textareaLabel.nativeElement.textContent.trim()).toEqual(label);
	});

	it('should set placeholder for input', () => {
		const placeholder = 'Test placeholder';
		fixture.componentRef.setInput('placeholder', placeholder);
		fixture.detectChanges();

		const input: DebugElement = fixture.debugElement.query(By.css('.input'));

		expect(input.nativeElement.placeholder).toEqual(placeholder);
	});

	it('should set input as required field', () => {
		fixture.componentRef.setInput('required', true);
		fixture.detectChanges();

		const input: DebugElement = fixture.debugElement.query(By.css('.input'));

		expect(input.nativeElement.required).toBe(true);
	});

	it('should disable input', () => {
		fixture.componentRef.setInput('disabled', true);
		fixture.detectChanges();

		const input: DebugElement = fixture.debugElement.query(By.css('.input'));

		expect(input.nativeElement.disabled).toBe(true);
	});
});
