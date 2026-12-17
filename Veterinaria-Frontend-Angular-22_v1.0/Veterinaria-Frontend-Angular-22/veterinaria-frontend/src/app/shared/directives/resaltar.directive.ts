import { Directive, ElementRef, HostListener, Input, inject } from '@angular/core';

/**
 * Directiva de atributo: resalta la fila o tarjeta bajo el cursor
 * cambiando su fondo, útil en las tablas de listados.
 *
 * Ejemplo: <tr appResaltar="#e8f4fd">
 */
@Directive({ selector: '[appResaltar]' })
export class ResaltarDirective {

  @Input({ alias: 'appResaltar' }) color = '#e8f4fd';

  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);
  private colorOriginal = '';

  @HostListener('mouseenter')
  alEntrar(): void {
    this.colorOriginal = this.elemento.nativeElement.style.backgroundColor;
    this.elemento.nativeElement.style.backgroundColor = this.color;
  }

  @HostListener('mouseleave')
  alSalir(): void {
    this.elemento.nativeElement.style.backgroundColor = this.colorOriginal;
  }
}
