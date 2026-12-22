import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MockComponents } from 'ng-mocks';
import { ButtonComponent } from '../shared/ui-elements/button/button.component';
import { DialogService } from '../shared/ui-elements/dialog/services/dialog.service';
import { LogotypeComponent } from '../shared/ui-elements/logotype/logotype.component';
import { HeaderComponent } from './header.component';
import { vi } from 'vitest';

describe('HeaderComponent', () => {
	let component: HeaderComponent;
	let fixture: ComponentFixture<HeaderComponent>;
	let fakeDialogService: { openDialog: ReturnType<typeof vi.fn> };

	beforeEach(() => {
		fakeDialogService = { openDialog: vi.fn() };

		TestBed.configureTestingModule({
			imports: [HeaderComponent, MockComponents(LogotypeComponent, ButtonComponent)],
			providers: [{ provide: DialogService, useValue: fakeDialogService }],
		}).compileComponents();

		fixture = TestBed.createComponent(HeaderComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create HeaderComponent', () => {
		expect(component).toBeTruthy();
	});
});
