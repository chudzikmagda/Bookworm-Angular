import { Component, OnInit, inject } from '@angular/core';
import { ActionsService } from './services/actions/actions.service';
import { RouterOutlet } from '@angular/router';

@Component({
	selector: 'c-root',
	templateUrl: './app.component.html',
	imports: [RouterOutlet],
})
export class AppComponent implements OnInit {
	private actionsService: ActionsService = inject(ActionsService);

	public ngOnInit(): void {
		this.loadSampleData();
	}

	private loadSampleData(): void {
		this.actionsService.getBookListFromApi().subscribe();
	}
}
