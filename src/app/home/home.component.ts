import { Component } from '@angular/core';
import { BooksComponent } from '../components/sections/books/books.component';
import { FooterComponent } from '../components/footer/footer.component';
import { HeaderComponent } from '../components/header/header.component';
import { IntroComponent } from '../components/sections/intro/intro.component';
import { MotivateQuoteComponent } from '../components/sections/motivational-quote/motivational-quote.component';
import { SummaryComponent } from '../components/sections/summary/summary.component';

@Component({
	selector: 'c-home',
	templateUrl: './home.component.html',
	imports: [
		BooksComponent,
		FooterComponent,
		HeaderComponent,
		IntroComponent,
		MotivateQuoteComponent,
		SummaryComponent,
	],
})
export class HomeComponent {}
