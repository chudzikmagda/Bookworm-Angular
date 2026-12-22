import { AppComponent } from './app.component';
import { ActionsService } from './services/actions/actions.service';
import { Spectator, createComponentFactory } from '@ngneat/spectator';
import { MockProvider } from 'ng-mocks';
import { of } from 'rxjs';
import { fakeAsync, tick } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { BookData } from './models/models';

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
	getBookListFromApi: jasmine.createSpy().and.returnValue(of(bookDataMock())),
};

describe('AppComponent', () => {
	let spectator: Spectator<AppComponent>;

	const createComponent = createComponentFactory({
		component: AppComponent,
		providers: [
			provideRouter([]),
			MockProvider(ActionsService, mockActionsService),
		],
	});

	beforeEach(() => {
		spectator = createComponent();
	});

	it('should load sample books on init', fakeAsync(() => {
		tick();
		expect(mockActionsService.getBookListFromApi).toHaveBeenCalledTimes(1);
	}));
});
