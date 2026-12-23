import { Component, computed, input } from '@angular/core';

const STYLES: Record<string, { label: string; css: string }> = {
  OPEN: { label: 'Abierto', css: 'bg-blue-100 text-blue-800' },
  IN_PROGRESS: { label: 'En progreso', css: 'bg-amber-100 text-amber-900' },
  RESOLVED: { label: 'Resuelto', css: 'bg-green-100 text-green-800' },
  CLOSED: { label: 'Cerrado', css: 'bg-slate-200 text-slate-700' },
};

@Component({
  selector: 'app-status-badge',
  template: `<span class="inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold {{ style().css }}">{{ style().label }}</span>`,
})
export class StatusBadge {
  readonly status = input.required<string>();
  protected readonly style = computed(() => STYLES[this.status()]);
}