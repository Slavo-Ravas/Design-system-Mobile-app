import type { Meta, StoryObj } from '@storybook/react-native';
import { SpikeBox } from './spike-box';

const meta = { title: 'Spike/SpikeBox', component: SpikeBox, args: { label: 'From the library' } } satisfies Meta<typeof SpikeBox>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
