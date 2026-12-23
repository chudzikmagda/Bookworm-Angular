import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ActionsService } from 'src/app/services/actions/actions.service';
import { IntroComponent } from './intro.component';
import { MockComponents } from 'ng-mocks';
import { ButtonComponent } from '../../shared/ui-elements/button/button.component';
import { SectionNames } from 'src/app/models/models';
import { vi } from 'vitest';
import { gsap } from 'gsap';

describe('IntroComponent', () => {
	let component: IntroComponent;
	let fixture: ComponentFixture<IntroComponent>;
	let fakeActionsService: { scrollToTheId: ReturnType<typeof vi.fn> };

	beforeEach(() => {
		fakeActionsService = { scrollToTheId: vi.fn() };

		TestBed.configureTestingModule({
			imports: [IntroComponent, MockComponents(ButtonComponent)],
			providers: [
				{
					provide: ActionsService,
					useValue: fakeActionsService,
				},
			],
		}).compileComponents();

		fixture = TestBed.createComponent(IntroComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create IntroComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should render the illustration as inline SVG paths', () => {
		const illustration: SVGSVGElement | null = fixture.nativeElement.querySelector('.hero-img svg');

		expect(illustration).not.toBeNull();
		expect(illustration?.querySelectorAll('path').length).toBeGreaterThan(0);
	});

	it('reveals each complete left-side book after the person', () => {
		vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));
		const timelineSpy = vi.spyOn(gsap, 'timeline');
		const animatedFixture = TestBed.createComponent(IntroComponent);

		try {
			animatedFixture.detectChanges();
			const timeline = timelineSpy.mock.results[0].value;
			const illustration: SVGSVGElement = animatedFixture.nativeElement.querySelector('.hero-img svg');
			const groups = Array.from(illustration.children).filter(element => element.localName === 'g');
			const bookParts = Array.from(groups[47].children);
			const books = [bookParts.slice(0, 19), bookParts.slice(19, 36), bookParts.slice(36, 37)];
			const tweens = timeline.getChildren(false, true, false) as gsap.core.Tween[];
			const personTween = tweens.find(tween => tween.targets().includes(groups[24]));
			const bookTweens = books.map(book => tweens.find(tween => tween.targets().includes(book[0])));

			expect(personTween !== undefined).toBe(true);
			expect(bookTweens.every(tween => tween !== undefined)).toBe(true);
			books.forEach((book, index) => {
				const targets = bookTweens[index]!.targets();
				expect(targets.length).toBe(book.length);
				expect(book.every((part, partIndex) => targets[partIndex] === part)).toBe(true);
			});
			expect(bookTweens[0]!.startTime()).toBeGreaterThanOrEqual(personTween!.endTime());
			expect(bookTweens[1]!.startTime()).toBeGreaterThanOrEqual(bookTweens[0]!.endTime());
			expect(bookTweens[2]!.startTime()).toBeGreaterThanOrEqual(bookTweens[1]!.endTime());

			const plantTween = tweens.find(tween => tween.targets().includes(groups[29]));
			expect(plantTween?.targets().includes(illustration.querySelector(':scope > polygon'))).toBe(true);
		} finally {
			animatedFixture.destroy();
			timelineSpy.mockRestore();
			vi.unstubAllGlobals();
		}
	});

	it('should set section name', () => {
		const section: HTMLElement = fixture.debugElement.query(By.css('.section--intro')).nativeElement;

		expect(section.id).toEqual(SectionNames.INTRO);
	});

	it('should scroll to the summary section', () => {
		component.goToSummary();

		fixture.detectChanges();

		expect(window.dispatchEvent(new Event('scroll'))).toBe(true);
		expect(fakeActionsService.scrollToTheId).toHaveBeenCalledTimes(1);
	});
});
