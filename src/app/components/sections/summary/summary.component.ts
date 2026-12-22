import { ChangeDetectorRef, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { Observable, skip, Subject, takeUntil, tap } from 'rxjs';
import { ActionsService } from 'src/app/services/actions/actions.service';
import { StateService } from 'src/app/services/state/state.service';
import { SectionNames, Quote, BookData } from 'src/app/models/models';
import { BookStats } from './models/summary.models';
import { BestBookComponent } from './components/best-book/best-book.component';
import { LastAddedBookComponent } from './components/last-added-book/last-added-book.component';
import { StatsComponent } from './components/stats/stats.component';
import { QuoteComponent } from './components/quote/quote.component';

@Component({
    selector: 'c-summary',
    templateUrl: './summary.component.html',
    styleUrl: './summary.component.scss',
    imports: [AsyncPipe, BestBookComponent, LastAddedBookComponent, StatsComponent, QuoteComponent],
})
export class SummaryComponent implements OnInit, OnDestroy {
	public readonly SECTION_NAME: typeof SectionNames = SectionNames;
	public quote$: Observable<Quote | null>;
	public bestBook: BookData;
	public stats: BookStats;
	public lastAddedBook: BookData;

	private readonly onDestroy$: Subject<void> = new Subject<void>();
	private readonly QUOTE_TAG: string = 'famous-quotes';

	private actionsService: ActionsService = inject(ActionsService);
	private stateService: StateService = inject(StateService);
	private changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

	public ngOnInit(): void {
		this.loadData();
	}

	private loadData(): void {
		this.loadQuote();
		this.loadBooks();
	}

	private loadQuote(): void {
		this.actionsService.getSummaryQuoteFormApi(this.QUOTE_TAG);
		this.quote$ = this.stateService.getSummaryQuote();
	}

	private loadBooks(): void {
		this.actionsService
			.getBooks()
			.pipe(
				takeUntil(this.onDestroy$),
				skip(1),
				tap((books: BookData[]) => {
					this.bestBook = this.setBestBook(books);
					this.lastAddedBook = this.setLastAddedBook(books);
					this.stats = this.setStats(books);
					this.changeDetectorRef.markForCheck();
				})
			)
			.subscribe();
	}

	private setBestBook(books: BookData[]): BookData {
		return books.reduce((prevBook: BookData, currBook: BookData) =>
			prevBook.rating > currBook.rating ? prevBook : currBook
		);
	}

	private avgRating(books: BookData[]): number {
		const ratings: number[] = books.map((book: BookData) => book.rating);
		return (
			ratings.reduce(
				(prevBookRating: number, currBookRating: number) => prevBookRating + currBookRating
			) / books.length
		);
	}

	private setStats(books: BookData[]): BookStats {
		return {
			booksLength: books.length,
			bestBook: this.bestBook ?? 'Add new book...',
			lastAddedBook: this.lastAddedBook ?? 'Add new book...',
			avgRating: this.avgRating(books) ?? 0,
		};
	}

	private setLastAddedBook(books: BookData[]): BookData {
		return books.reduce((prevBook: BookData, currBook: BookData) =>
			Date.parse(prevBook.date_add) > Date.parse(currBook.date_add) ? prevBook : currBook
		);
	}

	public ngOnDestroy(): void {
		this.onDestroy$.next();
		this.onDestroy$.complete();
	}
}
