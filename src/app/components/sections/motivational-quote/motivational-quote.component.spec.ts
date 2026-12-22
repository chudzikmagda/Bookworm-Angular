import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { BehaviorSubject } from 'rxjs';
import { Quote, SectionNames } from 'src/app/models/models';
import { ActionsService } from 'src/app/services/actions/actions.service';
import { StateService } from 'src/app/services/state/state.service';

import { MotivateQuoteComponent } from './motivational-quote.component';
import { vi } from 'vitest';

describe('MotivateQuoteComponent', () => {
	let component: MotivateQuoteComponent;
	let fixture: ComponentFixture<MotivateQuoteComponent>;
	let fakeActionsService: { getSectionQuoteFormApi: ReturnType<typeof vi.fn> };
	let fakeStateService: { getSectionQuote: ReturnType<typeof vi.fn> };
	const fakeQuote$ = new BehaviorSubject<Quote>({} as Quote);

	beforeEach(() => {
		fakeActionsService = { getSectionQuoteFormApi: vi.fn() };

		fakeStateService = { getSectionQuote: vi.fn() };

		fakeQuote$.next(fakeQuoteMock());
		fakeStateService.getSectionQuote.mockReturnValue(fakeQuote$);

		TestBed.configureTestingModule({
			imports: [MotivateQuoteComponent],
			providers: [
				{
					provide: ActionsService,
					useValue: fakeActionsService,
				},
				{
					provide: StateService,
					useValue: fakeStateService,
				},
			],
		}).compileComponents();

		fixture = TestBed.createComponent(MotivateQuoteComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create MotivateQuoteComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should set section name', async () => {
		await fixture.whenStable();
		fixture.detectChanges();
		const section: HTMLDivElement = fixture.debugElement.query(
			By.css('.section--motivational-quote')
		).nativeElement;

		expect(section.id).toEqual(SectionNames.MOTIVATIONAL_QUOTE);
	});

	it('should load quote on init', async () => {
		await fixture.whenStable();
		component.quote$.subscribe((data: Quote) => {
			expect(data).toEqual(fakeQuoteMock());
		});
		expect(fakeActionsService.getSectionQuoteFormApi).toHaveBeenCalledTimes(1);
		expect(fakeStateService.getSectionQuote).toHaveBeenCalled();
	});

	const fakeQuoteMock = (): Quote => {
		return {
			author: 'Alfred Tennyson',
			authorSlug: 'alfred-tennyson',
			content:
				'The happiness of a man in this life does not consist in the absence but in the mastery of his passions.',
			dateAdded: '2022-04-14',
			dateModified: '2022-04-14',
			length: 103,
			tags: ['famous-quotes', 'happiness'],
			_id: 'dHwWmstTfXUC',
		};
	};
});
