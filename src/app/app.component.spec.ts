import { beforeEach, describe, expect, it } from 'vitest';
import { AppComponent } from './app.component';
import { ActionsService } from './services/actions/actions.service';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { provideRouter } from '@angular/router';
import { BookData } from './models/models';
import { vi } from 'vitest';

const bookDataMock = (): BookData[] => {
	return [
		{
			id: 1,
			author: 'fakeAuthor',
			title: 'fakeTitle',
			language: 'fakeLang',
			description: 'fakeDescription',
			rating: 10,
			date_add: '10 November 2022',
			cover: 'fakeVover.jpg',
		},
	];
};

const mockActionsService = {
	getBookListFromApi: vi.fn().mockReturnValue(of(bookDataMock())),
};

describe('AppComponent', () => {
	let fixture: ComponentFixture<AppComponent>;

	beforeEach(async () => {
		await TestBed.configureTestingModule({
			imports: [AppComponent],
			providers: [provideRouter([]), { provide: ActionsService, useValue: mockActionsService }],
		}).compileComponents();
		fixture = TestBed.createComponent(AppComponent);
		fixture.detectChanges();
	});

	it('should load sample books on init', () => {
		expect(mockActionsService.getBookListFromApi).toHaveBeenCalledTimes(1);
	});
});
