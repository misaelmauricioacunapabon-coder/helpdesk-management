import { Component, computed, input } from '@angular/core';

const STYLES: Record<string, { label: string; css: string }> = {
  LOW: { label: 'Baja', css: 'bg-slate-200 text-slate-700' },
  MEDIUM: { label: 'Media', css: 'bg-blue-100 text-blue-800' },
  HIGH: { label: 'Alta', css: 'bg-orange-100 text-orange-800' },
  CRITICAL: { label: 'Crítica', css: 'bg-red-100 text-red-800' },
};

@Component({
  selector: 'app-priority-badge',
  template: `<span class="inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold {{ style().css }}">{{ style().label }}</span>`,
})
export class PriorityBadge {
  readonly priority = input.required<string>();
  protected readonly style = computed(() => STYLES[this.priority()]);
}