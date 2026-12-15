import { Pipe, PipeTransform } from '@angular/core'
import linkifyStr from 'linkify-string'

type LinkifyOptions = NonNullable<Parameters<typeof linkifyStr>[1]>;

@Pipe({
    name: 'linkify',
})
export class LinkifyPipe implements PipeTransform {
  transform(value: string | null | undefined, options?: LinkifyOptions): string {
    if (!value) {
      return '';
    }

    return linkifyStr(value, {
      target: '_blank',
      rel: 'noopener noreferrer',
      ...(options ?? {}),
    });
  }
}