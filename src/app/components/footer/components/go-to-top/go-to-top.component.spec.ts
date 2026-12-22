import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ButtonComponent } from 'src/app/components/shared/ui-elements/button/button.component';
import { ActionsService } from 'src/app/services/actions/actions.service';
import { GoToTopComponent } from './go-to-top.component';
import { vi } from 'vitest';

describe('GoToTopComponent', () => {
	let component: GoToTopComponent;
	let fixture: ComponentFixture<GoToTopComponent>;
	let fakeActionService: { scrollToTheId: ReturnType<typeof vi.fn> };

	beforeEach(() => {
		fakeActionService = { scrollToTheId: vi.fn() };

		TestBed.configureTestingModule({
			imports: [GoToTopComponent, ButtonComponent],
			providers: [{ provide: ActionsService, useValue: fakeActionService }],
		}).compileComponents();

		fixture = TestBed.createComponent(GoToTopComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create GoToTopComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should scroll to top', () => {
		component.goToTop();

		expect(fakeActionService.scrollToTheId).toHaveBeenCalledWith('header');
	});
});
