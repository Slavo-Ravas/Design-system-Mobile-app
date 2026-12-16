import type { ComponentType } from 'react';

import Actions from '../app/compare/actions';
import ButtonScreen from '../app/compare/button';
import CalendarScreen from '../app/compare/calendar';
import Charts from '../app/compare/charts';
import Content from '../app/compare/content';
import Controls from '../app/compare/controls';
import Display from '../app/compare/display';
import Form from '../app/compare/form';
import Icons from '../app/compare/icons';
import Inputs from '../app/compare/inputs';
import Navigation from '../app/compare/navigation';
import Sheet from '../app/compare/sheet';

/** What the Library tab offers. The screens are the same ones that are compared with Figma. */
export const catalog: { group: string; screens: { name: string; title: string; component: ComponentType }[] }[] = [
  {
    group: 'Actions',
    screens: [
      { name: 'button', title: 'Button', component: ButtonScreen },
      { name: 'actions', title: 'Chip, Toggle, Tabs, Slider, Toast', component: Actions },
    ],
  },
  {
    group: 'Forms',
    screens: [
      { name: 'form', title: 'Field, Input, Textarea, Select', component: Form },
      { name: 'controls', title: 'Checkbox, Radio Button, Switch', component: Controls },
      { name: 'inputs', title: 'Search, code, date and time', component: Inputs },
    ],
  },
  {
    group: 'Navigation',
    screens: [
      { name: 'navigation', title: 'Top Bar, Bottom Navigation', component: Navigation },
      { name: 'sheet', title: 'Bottom Sheet', component: Sheet },
    ],
  },
  {
    group: 'Content',
    screens: [
      { name: 'display', title: 'Card, Badge, Alert, Divider', component: Display },
      { name: 'content', title: 'Item, Avatar, Accordion, Empty', component: Content },
      { name: 'calendar', title: 'Calendar, Table, Carousel', component: CalendarScreen },
      { name: 'charts', title: 'Charts', component: Charts },
      { name: 'icons', title: 'Icon sets', component: Icons },
    ],
  },
];
