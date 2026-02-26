import { trigger, transition, style, animate, keyframes } from '@angular/animations';

export const formAnimations = [
  trigger('formEntrance', [
    transition(':enter', [
      style({ opacity: 0, transform: 'translateY(30px)' }),
      animate('0.6s cubic-bezier(0.16, 1, 0.3, 1)', style({ opacity: 1, transform: 'translateY(0)' }))
    ])
  ]),
  trigger('shake', [
    transition('* => true', [
      animate('0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97)', keyframes([
        style({ transform: 'translateX(0)', offset: 0 }),
        style({ transform: 'translateX(-6px)', offset: 0.2 }),
        style({ transform: 'translateX(5px)', offset: 0.4 }),
        style({ transform: 'translateX(-3px)', offset: 0.6 }),
        style({ transform: 'translateX(2px)', offset: 0.8 }),
        style({ transform: 'translateX(0)', offset: 1 })
      ]))
    ])
  ]),
  trigger('fadeSlide', [
    transition(':enter', [
      style({ opacity: 0, transform: 'scale(0.97)' }),
      animate('0.4s ease-out', style({ opacity: 1, transform: 'scale(1)' }))
    ])
  ])
];
