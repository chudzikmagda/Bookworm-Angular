import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ActionsService } from 'src/app/services/actions/actions.service';
import { DialogService } from './services/dialog.service';
import { ButtonComponent } from '../button/button.component';

import { DialogComponent } from './dialog.component';
import { DialogVariant } from './models/dialog.models';
import { vi } from 'vitest';

describe('DialogComponent', () => {
	let component: DialogComponent;
	let fixture: ComponentFixture<DialogComponent>;
	let fakeActionsService: { closeDialog: ReturnType<typeof vi.fn> };
	let fakeDialogService: {
		closeDialog: ReturnType<typeof vi.fn>;
		registerCloseAnimation: ReturnType<typeof vi.fn>;
		unregisterCloseAnimation: ReturnType<typeof vi.fn>;
	};
	let dialog: HTMLElement;

	beforeEach(() => {
		fakeActionsService = { closeDialog: vi.fn() };
		fakeDialogService = {
			closeDialog: vi.fn(),
			registerCloseAnimation: vi.fn(),
			unregisterCloseAnimation: vi.fn(),
		};

		TestBed.configureTestingModule({
			imports: [DialogComponent, ButtonComponent],
			providers: [
				{ provide: ActionsService, useValue: fakeActionsService },
				{ provide: DialogService, useValue: fakeDialogService },
			],
		}).compileComponents();

		fixture = TestBed.createComponent(DialogComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
		dialog = fixture.debugElement.query(By.css('dialog')).nativeElement;
	});

	it('should create DialogComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should create centred DialogComponent', () => {
		fixture.componentRef.setInput('variant', DialogVariant.CENTER);
		fixture.detectChanges();

		expect(dialog.classList.contains('dialog--center')).toBe(true);
	});

	it('should create bottom DialogComponent', () => {
		fixture.componentRef.setInput('variant', DialogVariant.BOTTOM);
		fixture.detectChanges();

		expect(dialog.classList.contains('dialog--bottom')).toBe(true);
	});

	it('should close DialogComponent on button click', () => {
		const button: HTMLElement = fixture.debugElement.query(By.directive(ButtonComponent)).nativeElement;

		button.click();

		expect(fakeDialogService.closeDialog).toHaveBeenCalledTimes(1);
	});
});
