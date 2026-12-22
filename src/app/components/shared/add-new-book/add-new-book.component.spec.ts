import { beforeEach, describe, expect, it } from 'vitest';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { MockComponents } from 'ng-mocks';
import { ActionsService } from 'src/app/services/actions/actions.service';
import { BookFormComponent } from '../book-form/book-form.component';
import { BookFormService } from '../book-form/services/book-form.service';
import { DialogComponent } from '../ui-elements/dialog/dialog.component';
import { DialogService } from '../ui-elements/dialog/services/dialog.service';
import { AddNewBookComponent } from './add-new-book.component';
import { vi } from 'vitest';

describe('AddNewBookComponent', () => {
	let component: AddNewBookComponent;
	let fixture: ComponentFixture<AddNewBookComponent>;
	let fakeDialogService: { closeDialog: ReturnType<typeof vi.fn> };
	let fakeBookFormService: { setBookForm: ReturnType<typeof vi.fn> };
	let fakeActionsService: {
		addNewBook: ReturnType<typeof vi.fn>;
		getLastBookId: ReturnType<typeof vi.fn>;
	};

	beforeEach(() => {
		fakeDialogService = { closeDialog: vi.fn() };
		fakeBookFormService = { setBookForm: vi.fn() };
		fakeActionsService = { addNewBook: vi.fn(), getLastBookId: vi.fn() };

		TestBed.configureTestingModule({
			imports: [
				AddNewBookComponent,
				MockComponents(DialogComponent, BookFormComponent),
				ReactiveFormsModule,
			],
			providers: [
				{
					provide: DialogService,
					useValue: fakeDialogService,
				},
				{
					provide: BookFormService,
					useValue: fakeBookFormService,
				},
				{
					provide: ActionsService,
					useValue: fakeActionsService,
				},
			],
		}).compileComponents();

		fixture = TestBed.createComponent(AddNewBookComponent);
		component = fixture.componentInstance;
		fixture.detectChanges();
	});

	it('should create component', () => {
		expect(component).toBeTruthy();
	});
});
