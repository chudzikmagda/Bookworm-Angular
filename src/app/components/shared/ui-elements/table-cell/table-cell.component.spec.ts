import { DebugElement } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { beforeEach, describe, expect, it } from 'vitest';
import { TableCellVariant } from './models/table-cell.models';
import { TableCellComponent } from './table-cell.component';

describe('TableCellComponent', () => {
	let component: TableCellComponent;
	let fixture: ComponentFixture<TableCellComponent>;
	let tableCell: DebugElement;

	beforeEach(() => {
		TestBed.configureTestingModule({
			imports: [TableCellComponent],
		}).compileComponents();

		fixture = TestBed.createComponent(TableCellComponent);
		component = fixture.componentInstance;
		tableCell = fixture.debugElement.query(By.css('.table-cell'));
		fixture.detectChanges();
	});

	it('should create TableCellComponent', () => {
		expect(component).toBeTruthy();
	});

	it('should set default class on init', () => {
		component.ngOnInit();

		expect(tableCell.nativeElement.classList.contains('table-cell')).toBe(true);
	});

	it('should create cover variant of table cell', () => {
		fixture.componentRef.setInput('variant', TableCellVariant.COVER);
		fixture.detectChanges();

		expect(tableCell.nativeElement.classList.contains('table-cell--cover')).toBe(true);
	});

	it('should create title variant of table cell', () => {
		fixture.componentRef.setInput('variant', TableCellVariant.TITLE);
		fixture.detectChanges();

		expect(tableCell.nativeElement.classList.contains('table-cell--title')).toBe(true);
	});

	it('should create table cell with valign center', () => {
		fixture.componentRef.setInput('valignCenter', true);
		fixture.detectChanges();

		expect(tableCell.nativeElement.classList.contains('table-cell--valign-center')).toBe(true);
	});

	it('should create editable table cell', () => {
		fixture.componentRef.setInput('editable', true);
		fixture.detectChanges();

		expect(tableCell.nativeElement.contentEditable).toBe(true);
	});
});
