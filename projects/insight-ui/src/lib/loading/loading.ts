import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'i-loading',
  imports: [],
  template: `<div
      class="spinner-border spinner-border-sm"
      role="status"
      [class.light]="light()"
    ></div>
    {{ label() }}`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[attr.light]': 'light()',
  },
})
export class ILoading {
  readonly label = input<string>('Loading..');
  readonly light = input<boolean>(false);
}
