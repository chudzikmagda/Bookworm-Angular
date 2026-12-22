import { Component, ViewChild, ViewContainerRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { DialogComponent } from '../dialog.component';
import { DialogService } from './dialog.service';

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
		expect(document.body.classList.contains('dialog-open')).toBeTrue();

		service.closeDialog();
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('.dialog-wrapper')).not.toBeNull();

		await new Promise((resolve) => setTimeout(resolve, 500));
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('c-dialog')).toBeNull();
		expect(document.body.classList.contains('dialog-open')).toBeFalse();
	});

	it('closes even when no animations are active', async () => {
		const fixture = TestBed.createComponent(TestHostComponent);
		const service = TestBed.inject(DialogService);
		fixture.detectChanges();
		service.openDialog(fixture.componentInstance.container, TestDialogComponent);
		fixture.detectChanges();
		const elements: NodeListOf<Element> = fixture.nativeElement.querySelectorAll(
			'.dialog-wrapper, .dialog-bg'
		);
		elements.forEach((element) => spyOn(element, 'getAnimations').and.returnValue([]));

		service.closeDialog();
		await Promise.resolve();
		await Promise.resolve();
		fixture.detectChanges();
		expect(fixture.nativeElement.querySelector('c-dialog')).toBeNull();
	});
});
