import { beforeEach, describe, expect, it } from 'vitest';
import { Component, ViewChild, ViewContainerRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DialogComponent } from '../dialog.component';
import { DialogService } from './dialog.service';
import { vi } from 'vitest';

@Component({
	template: '<ng-template #container></ng-template>',
})
class TestHostComponent {
	@ViewChild('container', { read: ViewContainerRef, static: true })
	public container!: ViewContainerRef;
}

@Component({
	template: '<c-dialog></c-dialog>',
	imports: [DialogComponent],
})
class TestDialogComponent {}

describe('DialogService', () => {
	it('keeps the dialog until its closing animations finish', async () => {
		const fixture = TestBed.createComponent(TestHostComponent);
		const service = TestBed.inject(DialogService);
		fixture.detectChanges();

		service.openDialog(fixture.componentInstance.container, TestDialogComponent);
		fixture.detectChanges();
		expect(document.body.classList.contains('dialog-open')).toBe(true);

		const animationContainer: HTMLElement =
			fixture.nativeElement.querySelector('.dialog-container');
		let finishAnimation!: () => void;
		const animationFinished = new Promise<void>((resolve) => {
			finishAnimation = resolve;
		});
		Object.defineProperty(animationContainer.children[0], 'getAnimations', {
			configurable: true,
			value: vi.fn().mockReturnValue([{ finished: animationFinished }]),
		});
		Object.defineProperty(animationContainer.children[1], 'getAnimations', {
			configurable: true,
			value: vi.fn().mockReturnValue([]),
		});

		service.closeDialog();
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('.dialog-wrapper')).not.toBeNull();

		finishAnimation();
		await new Promise((resolve) => setTimeout(resolve, 0));
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('c-dialog')).toBeNull();
		expect(document.body.classList.contains('dialog-open')).toBe(false);
	});

	it('closes even when no animations are active', async () => {
		const fixture = TestBed.createComponent(TestHostComponent);
		const service = TestBed.inject(DialogService);
		fixture.detectChanges();
		service.openDialog(fixture.componentInstance.container, TestDialogComponent);
		fixture.detectChanges();
		const animationContainer: HTMLElement =
			fixture.nativeElement.querySelector('.dialog-container');
		Array.from(animationContainer.children).forEach((element) => {
			Object.defineProperty(element, 'getAnimations', {
				configurable: true,
				value: vi.fn().mockReturnValue([]),
			});
		});

		service.closeDialog();
		await Promise.resolve();
		await Promise.resolve();
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('c-dialog')).toBeNull();
	});
});
