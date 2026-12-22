import { ComponentRef, Injectable, Type, ViewContainerRef } from '@angular/core';

@Injectable({
	providedIn: 'root',
})
export class DialogService {
	private componentRef: ComponentRef<unknown> | null = null;
	private closingComponent: ComponentRef<unknown> | null = null;
	private closeAnimation: ((finish: () => void) => void) | null = null;

	public openDialog(viewContainerRef: ViewContainerRef, componentType: Type<unknown>): void {
		this.componentRef = viewContainerRef.createComponent(componentType);
	}

	public closeDialog(): void {
		const componentRef = this.componentRef;
		if (!componentRef) {
			throw new Error('Cannot close a dialog that is not open.');
		}
		if (this.closingComponent === componentRef) {
			return;
		}
		this.closingComponent = componentRef;
		const finish = (): void => {
			if (!componentRef.hostView.destroyed) {
				componentRef.destroy();
			}
			if (this.componentRef === componentRef) {
				this.componentRef = null;
			}
			if (this.closingComponent === componentRef) {
				this.closingComponent = null;
			}
		};
		if (this.closeAnimation) {
			this.closeAnimation(finish);
		} else {
			finish();
		}
	}

	public registerCloseAnimation(animation: (finish: () => void) => void): void {
		this.closeAnimation = animation;
	}

	public unregisterCloseAnimation(animation: (finish: () => void) => void): void {
		if (this.closeAnimation === animation) {
			this.closeAnimation = null;
		}
	}
}
