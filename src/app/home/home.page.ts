import { Component, OnInit } from '@angular/core';
import { CalculatorService, CalculationResult } from '../services/calculator.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit {
  decimal: number = 0.345;
  periodo: number = 1;
  result: CalculationResult | null = null;
  operdisp: boolean = false;
  resultdisp: boolean = false;

  constructor(private calculatorService: CalculatorService) {}

  ngOnInit() {
    this.calculate();
  }

  calculate() {
    this.result = this.calculatorService.calcula(this.decimal, this.periodo);
  }

  onDecimalChange() {
    this.calculate();
  }

  onPeriodChange() {
    this.calculate();
  }
}
