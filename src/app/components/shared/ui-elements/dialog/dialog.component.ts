import {
	Component,
	ElementRef,
	Input,
	OnDestroy,
	OnInit,
	Renderer2,
	inject,
} from '@angular/core';
import { DialogClasses, DialogVariant } from './models/dialog.models';
import { DialogService } from './services/dialog.service';
import { ButtonVariant } from '../button/models/button.models';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../button/button.component';

@Component({
    selector: 'c-dialog',
    templateUrl: './dialog.component.html',
    styleUrl: './dialog.component.scss',
    imports: [CommonModule, ButtonComponent],
})
export class DialogComponent implements OnInit, OnDestroy {
	@Input() public variant!: DialogVariant;

	public readonly BUTTON_VARIANT: typeof ButtonVariant = ButtonVariant;

	private dialogService: DialogService = inject(DialogService);
	private element: ElementRef<HTMLElement> = inject(ElementRef);
	private renderer: Renderer2 = inject(Renderer2);
	private readonly animateClose = (finish: () => void): void => {
		const container = this.element.nativeElement.querySelector('.dialog-container');
		if (!container) {
			throw new Error('Dialog animation container was not found.');
		}
		container.classList.add('dialog-container--leaving');
		const animations = Array.from(container.children).flatMap((element) =>
			element.getAnimations().map((animation) => animation.finished)
		);
		Promise.allSettled(animations).then(finish);
	};

	public ngOnInit(): void {
		this.renderer.addClass(document.body, 'dialog-open');
		this.dialogService.registerCloseAnimation(this.animateClose);
	}

	public setClasses(): DialogClasses {
		return {
			dialog: true,
			'dialog--bottom': this.variant === DialogVariant.BOTTOM,
			'dialog--center': this.variant === DialogVariant.CENTER,
		};
	}

	public closeDialog(): void {
		this.dialogService.closeDialog();
	}

	public ngOnDestroy(): void {
		this.dialogService.unregisterCloseAnimation(this.animateClose);
		this.renderer.removeClass(document.body, 'dialog-open');
	}
}
