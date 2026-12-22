import { beforeEach, describe, expect, it } from 'vitest';
import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { TextareaComponent } from './textarea.component';

describe('TextareaComponent', () => {
	let component: TextareaComponent;
	let fixture: ComponentFixture<TextareaComponent>;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [TextareaComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(TextareaComponent);
		component = fixture.componentInstance;
		component.disabled = false;
		fixture.detectChanges();
	});

	it('should create TextareaComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should set value from textarea', () => {
		const value = 'Test value';
		component.writeValue(value);

		expect(component.value).toEqual(value);
	});

	it('should set label for textarea', () => {
		const label = 'Test label';
		fixture.componentRef.setInput('label', label);
		fixture.detectChanges();

		const textareaLabel = fixture.debugElement.query(By.css('.textarea-label'));

		expect(textareaLabel.nativeElement.textContent.trim()).toEqual(label);
	});

	it('should set placeholder for textarea', () => {
		const placeholder = 'Test placeholder';
		fixture.componentRef.setInput('placeholder', placeholder);
		fixture.detectChanges();

		const textarea: DebugElement = fixture.debugElement.query(By.css('.textarea'));

		expect(textarea.nativeElement.placeholder).toEqual(placeholder);
	});

	it('should set textarea as required field', () => {
		fixture.componentRef.setInput('required', true);
		fixture.detectChanges();

		const textarea: DebugElement = fixture.debugElement.query(By.css('.textarea'));

		expect(textarea.nativeElement.required).toBe(true);
	});

	it('should disable textarea', () => {
		fixture.componentRef.setInput('disabled', true);
		fixture.detectChanges();

		const textarea: DebugElement = fixture.debugElement.query(By.css('.textarea'));

		expect(textarea.nativeElement.disabled).toBe(true);
	});
});
