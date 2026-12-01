import { describe, expect, it } from 'vitest';
import { calcularTotal } from '../src/carrito/calcularTotal';

describe('calcularTotal', () => {
  it('devuelve 0 cuando el carrito está vacío', () => {
    expect(calcularTotal([])).toBe(0);
  });

  it('calcula el total de un producto con descuento redondeado a 2 decimales', () => {
    expect(calcularTotal([{ precio: 100, cantidad: 2, descuento: 0.15 }])).toBe(170);
    expect(calcularTotal([{ precio: 19.99, cantidad: 1, descuento: 0.1 }])).toBe(17.99);
  });

  it('lanza un error con "Cantidad inválida" cuando alguna cantidad es negativa', () => {
    expect(() =>
      calcularTotal([{ precio: 50, cantidad: -1 }]),
    ).toThrowError(new Error('Cantidad inválida'));
  });

  it('lanza un error con "Precio inválido" cuando el precio es negativo', () => {
    expect(() =>
      calcularTotal([{ precio: -100, cantidad: 2 }]),
    ).toThrowError(new Error('Precio inválido'));
  });

  it('lanza un error con "Descuento inválido" cuando el descuento no está entre 0 y 1', () => {
    expect(() =>
      calcularTotal([{ precio: 100, cantidad: 1, descuento: -0.2 }]),
    ).toThrowError(new Error('Descuento inválido'));

    expect(() =>
      calcularTotal([{ precio: 100, cantidad: 1, descuento: 1.5 }]),
    ).toThrowError(new Error('Descuento inválido'));
  });
});
