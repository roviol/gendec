import { Injectable } from '@angular/core';

export interface CalculationResult {
  decimalmostrar: string;
  entero: string;
  partedecimal: string;
  anteperiodo: string;
  periodorep: string;
  numeradorA?: string;
  numeradorB?: string;
  numeradorC: string;
  denominadorA?: string;
  denominadorB?: string;
  denominadorC: string;
  resultado: number | string;
  final: string;
}

@Injectable({
  providedIn: 'root'
})
export class CalculatorService {

  constructor() { }

  /**
   * Pads a string to the right with a specified character
   */
  private padRight(str: string, length: number, char: string = ' '): string {
    while (str.length < length) {
      str += char;
    }
    return str;
  }

  /**
   * Safely evaluates a simple arithmetic expression (addition and subtraction only)
   * Replaces the unsafe eval() from the original code
   */
  private safeEval(expression: string): number {
    // Remove all whitespace
    const cleaned = expression.replace(/\s/g, '');

    // Handle simple number
    if (/^\d+$/.test(cleaned)) {
      return parseInt(cleaned, 10);
    }

    // Handle subtraction (e.g., "123 - 45")
    if (/^\d+\-\d+$/.test(cleaned)) {
      const parts = cleaned.split('-');
      return parseInt(parts[0], 10) - parseInt(parts[1], 10);
    }

    // Handle addition (e.g., "123 + 45")
    if (/^\d+\+\d+$/.test(cleaned)) {
      const parts = cleaned.split('+');
      return parseInt(parts[0], 10) + parseInt(parts[1], 10);
    }

    // If we can't parse it safely, return 0
    return 0;
  }

  /**
   * Calculates the generating fraction from a decimal number
   * @param decimal The decimal number to convert
   * @param periodo The number of repeating digits (0-6)
   * @returns CalculationResult object with all the calculation details
   */
  calcula(decimal: number, periodo: number): CalculationResult {
    const decimalstr = decimal.toString();

    // Extract integer part
    const dotIndex = decimalstr.indexOf('.');
    const entero = dotIndex >= 0 ? decimalstr.substring(0, dotIndex) : decimalstr;
    const enterostr = entero.toString();

    // Extract period (last N digits)
    const periodostr = decimalstr.substring(decimalstr.length - periodo);
    const periodorep = periodostr;

    // Extract decimal part
    const partedecimal = decimalstr.substring(enterostr.length);

    // Extract ante-period (non-repeating decimal part)
    const anteperiodo = partedecimal.substring(0, partedecimal.length - periodostr.length);

    let result: CalculationResult = {
      decimalmostrar: '',
      entero,
      partedecimal,
      anteperiodo,
      periodorep,
      numeradorC: '',
      denominadorC: '',
      resultado: 0,
      final: ''
    };

    // Check if the period is valid
    if (partedecimal.length > periodo) {
      if (periodo === 0) {
        // No repeating period
        result.decimalmostrar = decimalstr;
        result.numeradorA = enterostr;
        result.numeradorB = anteperiodo.substring(1);
        result.numeradorC = parseInt(result.numeradorA + result.numeradorB).toString();
        result.denominadorA = '1';
        result.denominadorB = this.padRight('0', partedecimal.length - 1, '0');
        result.denominadorC = result.denominadorA + result.denominadorB;
        result.final = '';
        result.resultado = this.safeEval(result.numeradorC);
      } else {
        // Has repeating period
        result.decimalmostrar = decimalstr + periodostr + periodostr + '...';
        result.numeradorA = parseInt(enterostr + partedecimal.substring(1)).toString();
        result.numeradorB = parseInt(enterostr + anteperiodo.substring(1)).toString();

        if (result.numeradorB === '0') {
          result.numeradorC = result.numeradorA;
        } else {
          result.numeradorC = result.numeradorA + ' - ' + result.numeradorB;
        }

        result.denominadorA = this.padRight('9', periodorep.length, '9');
        result.denominadorB = this.padRight('', anteperiodo.length - 1, '0');
        result.denominadorC = result.denominadorA + result.denominadorB;
        result.final = '...';
        result.resultado = this.safeEval(result.numeradorC);
      }
    } else {
      // Error: period is longer than decimal part
      result.numeradorC = 'Error';
      result.denominadorC = '';
      result.final = '';
      result.resultado = 'Periodo mayor que la parte decimal';
    }

    return result;
  }
}
