import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { BookStats } from '../../models/summary.models';

@Component({
    selector: 'c-stats',
    templateUrl: './stats.component.html',
    styleUrl: './stats.component.scss',
    imports: [DecimalPipe],
})
export class StatsComponent {
	@Input() public stats: BookStats;
}
