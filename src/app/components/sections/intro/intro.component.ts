import {
	AfterViewInit,
	Component,
	ElementRef,
	OnDestroy,
	ViewChild,
	ViewContainerRef,
	inject,
} from '@angular/core';
import { gsap } from 'gsap';
import { SectionNames } from 'src/app/models/models';
import { ActionsService } from 'src/app/services/actions/actions.service';
import { DialogService } from '../../shared/ui-elements/dialog/services/dialog.service';
import { AddNewBookComponent } from '../../shared/add-new-book/add-new-book.component';
import { ButtonSize, ButtonVariant } from '../../shared/ui-elements/button/models/button.models';
import { ButtonComponent } from '../../shared/ui-elements/button/button.component';

@Component({
	selector: 'c-intro',
	templateUrl: './intro.component.html',
	styleUrl: './intro.component.scss',
	imports: [ButtonComponent],
})
export class IntroComponent implements AfterViewInit, OnDestroy {
	@ViewChild('addNewBookDialog', { read: ViewContainerRef }) public addNewBookDialog!: ViewContainerRef;
	@ViewChild('introIllustration', { static: true }) private introIllustration!: ElementRef<SVGSVGElement>;
	public readonly SECTION_NAME: typeof SectionNames = SectionNames;
	public readonly BUTTON_SIZE: typeof ButtonSize = ButtonSize;
	public readonly BUTTON_VARIANT: typeof ButtonVariant = ButtonVariant;

	private actionService: ActionsService = inject(ActionsService);
	private dialogService: DialogService = inject(DialogService);
	private animation?: gsap.core.Timeline;
	private floatingAnimations: gsap.core.Tween[] = [];

	public ngAfterViewInit(): void {
		if (
			typeof window === 'undefined' ||
			typeof window.matchMedia !== 'function' ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return;
		}

		const rootElements = Array.from(this.introIllustration.nativeElement.children);
		const rootGroups = rootElements.filter(
			(element): element is SVGGElement => element.localName === 'g'
		);
		const shelf = rootGroups.slice(9, 20);
		const plants = [
			...rootGroups.slice(0, 6),
			...rootGroups.slice(29, 47),
			...rootElements.filter((element) => element.localName === 'polygon'),
		];
		const person = rootGroups.slice(21, 29);
		const floatingBookParts = Array.from(rootGroups[47].children);
		const books: Element[][] = [
			[rootGroups[20]],
			floatingBookParts.slice(0, 19),
			[rootGroups[48]],
			floatingBookParts.slice(19, 36),
			[rootGroups[6]],
			floatingBookParts.slice(36, 37),
		];
		const hearts = rootGroups.slice(49, 56);
		const timeline = gsap.timeline();

		timeline
			.fromTo(
				shelf,
				{ autoAlpha: 0, y: 28 },
				{ autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' }
			)
			.fromTo(
				plants,
				{ autoAlpha: 0, y: 24 },
				{ autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' },
				'+=0.08'
			)
			.fromTo(
				person,
				{ autoAlpha: 0, y: 22 },
				{ autoAlpha: 1, y: 0, duration: 0.35, ease: 'power3.out' },
				'+=0.08'
			);

		for (const book of books) {
			timeline.fromTo(
				book,
				{ autoAlpha: 0, y: 14 },
				{ autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' },
				'+=0.08'
			);
		}

		timeline.fromTo(
			hearts,
			{ autoAlpha: 0, y: 8 },
			{ autoAlpha: 1, y: 0, duration: 0.3, ease: 'power2.out', stagger: 0.12 },
			'+=0.08'
		);

		timeline.call(() => {
			for (const [index, book] of books.slice(1).entries()) {
				this.floatingAnimations.push(
					gsap.to(book, {
						...(book === books[5] ? { x: 5 } : { y: -5 }),
						duration: 2 + index * 0.15,
						ease: 'sine.inOut',
						repeat: -1,
						yoyo: true,
					})
				);
			}

			hearts.forEach((heart, index) => {
				this.floatingAnimations.push(
					gsap.to(heart, {
						y: -4,
						duration: 1.8 + index * 0.1,
						ease: 'sine.inOut',
						repeat: -1,
						yoyo: true,
					})
				);
			});
		});

		this.animation = timeline;
	}

	public ngOnDestroy(): void {
		this.animation?.kill();
		this.floatingAnimations.forEach((animation) => animation.kill());
	}

	public goToSummary(): void {
		this.actionService.scrollToTheId(SectionNames.SUMMARY);
	}

	public openDialog(): void {
		this.dialogService.openDialog(this.addNewBookDialog, AddNewBookComponent);
	}
}
