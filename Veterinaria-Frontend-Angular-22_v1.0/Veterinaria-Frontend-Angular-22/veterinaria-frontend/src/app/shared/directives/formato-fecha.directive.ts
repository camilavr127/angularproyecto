import { Directive, ElementRef, Input, OnChanges, inject } from '@angular/core';

/**
 * Directiva de atributo: formatea fechas ISO del backend
 * (2026-12-10T14:30:00 o 2022-05-10) como dd/mm/aaaa hh:mm.
 *
 * Ejemplo: <span appFormatoFecha>{{ consulta.fecha }}</span>
 */
@Directive({ selector: '[appFormatoFecha]' })
export class FormatoFechaDirective implements OnChanges {

  @Input({ alias: 'appFormatoFecha' }) fechaIso: string | null = null;

  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef);

  ngOnChanges(): void {
    this.elemento.nativeElement.textContent = this.formatear(this.fechaIso);
  }

  private formatear(valor: string | null): string {
    if (!valor) {
      return '-';
    }
    const fecha = new Date(valor);
    if (isNaN(fecha.getTime())) {
      return valor;
    }
    const dia = String(fecha.getDate()).padStart(2, '0');
    const mes = String(fecha.getMonth() + 1).padStart(2, '0');
    const anio = fecha.getFullYear();
    const hora = String(fecha.getHours()).padStart(2, '0');
    const minuto = String(fecha.getMinutes()).padStart(2, '0');
    const tieneHora = valor.includes('T');
    return tieneHora
      ? `${dia}/${mes}/${anio} ${hora}:${minuto}`
      : `${dia}/${mes}/${anio}`;
  }
}
