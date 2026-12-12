import type { ComponentProps } from 'react';
import { Button as ReactButton, formatNumber as formatForReact } from '@sycee-ui/react';
import { Button as VueButton, formatNumber as formatForVue } from '@sycee-ui/vue';

declare function renderReactButton(props: ComponentProps<typeof ReactButton>): void;
declare function renderVueButton(props: InstanceType<typeof VueButton>['$props']): void;

renderReactButton({ size: 'sm' });
renderVueButton({ size: 'lg' });
// @ts-expect-error The React component must retain its size union.
renderReactButton({ size: 'huge' });
// @ts-expect-error The Vue SFC must retain its size union.
renderVueButton({ size: 'huge' });

formatForReact(1000).toUpperCase();
formatForVue(1000).toUpperCase();
