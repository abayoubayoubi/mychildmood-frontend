import { Component, Input } from '@angular/core';

export type IconName =
  | 'face-smile' | 'face-neutral' | 'face-tired' | 'face-sad' | 'face-angry' | 'face-sleepy'
  | 'thermometer' | 'chart-bar' | 'users' | 'heart-pulse' | 'mail' | 'check-circle'
  | 'pill' | 'moon' | 'activity' | 'chevron-down' | 'chevron-right' | 'logout' | 'plus-circle';

@Component({
  selector: 'app-icon',
  styles: [':host { display: inline-flex; }'],
  template: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
         stroke-linecap="round" stroke-linejoin="round" class="h-full w-full" aria-hidden="true"
         [ngSwitch]="name">

      <!-- Humeurs -->
      <g *ngSwitchCase="'face-smile'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M8.5 14a4.5 4.5 0 0 0 7 0"/>
        <path d="M9 9.6h.01M15 9.6h.01" stroke-width="2.4"/>
      </g>
      <g *ngSwitchCase="'face-neutral'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M9 15h6"/>
        <path d="M9 9.6h.01M15 9.6h.01" stroke-width="2.4"/>
      </g>
      <g *ngSwitchCase="'face-tired'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M9 15.5h6"/>
        <path d="M7.8 9l2.4 1M16.2 9l-2.4 1"/>
      </g>
      <g *ngSwitchCase="'face-sad'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M15.5 15.8a4.5 4.5 0 0 0-7 0"/>
        <path d="M9 9.6h.01M15 9.6h.01" stroke-width="2.4"/>
      </g>
      <g *ngSwitchCase="'face-angry'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M15.5 16a4.5 4.5 0 0 0-7 0"/>
        <path d="M8 8.5l2.5 1.2M16 8.5l-2.5 1.2"/>
        <path d="M9.4 11.4h.01M14.6 11.4h.01" stroke-width="2.4"/>
      </g>
      <g *ngSwitchCase="'face-sleepy'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M8 10.2c.7.8 1.6.8 2.3 0M13.7 10.2c.7.8 1.6.8 2.3 0"/>
        <path d="M10.8 15.4h2.4"/>
      </g>

      <!-- Santé / suivi -->
      <g *ngSwitchCase="'thermometer'">
        <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z"/>
      </g>
      <g *ngSwitchCase="'chart-bar'">
        <path d="M3 3v16a2 2 0 0 0 2 2h16"/>
        <path d="M8 17v-5M13 17V7M18 17v-9"/>
      </g>
      <g *ngSwitchCase="'users'">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </g>
      <g *ngSwitchCase="'heart-pulse'">
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.51 4.04 3 5.5l7 7Z"/>
        <path d="M3.22 12H9l1.5-2.5L13 14l1.5-2h6.28" stroke-width="1.5"/>
      </g>
      <g *ngSwitchCase="'pill'">
        <path d="M10.5 20.5 3.5 13.5a4.95 4.95 0 1 1 7-7l7 7a4.95 4.95 0 1 1-7 7Z"/>
        <path d="m8.5 8.5 7 7"/>
      </g>
      <g *ngSwitchCase="'moon'">
        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
      </g>
      <g *ngSwitchCase="'activity'">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2"/>
      </g>

      <!-- Divers -->
      <g *ngSwitchCase="'mail'">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </g>
      <g *ngSwitchCase="'check-circle'">
        <circle cx="12" cy="12" r="9"/>
        <path d="m8.5 12.2 2.4 2.4 4.6-4.8"/>
      </g>
      <g *ngSwitchCase="'plus-circle'">
        <circle cx="12" cy="12" r="9"/>
        <path d="M12 8v8M8 12h8"/>
      </g>
      <g *ngSwitchCase="'chevron-down'">
        <path d="m6 9 6 6 6-6"/>
      </g>
      <g *ngSwitchCase="'chevron-right'">
        <path d="m9 6 6 6-6 6"/>
      </g>
      <g *ngSwitchCase="'logout'">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        <path d="m16 17 5-5-5-5M21 12H9"/>
      </g>
    </svg>
  `
})
export class IconComponent {
  @Input() name: IconName = 'face-smile';
}
