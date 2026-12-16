import { Button } from '@vacuumlabs/mobile-ui';
import { router } from 'expo-router';
import { Uniwind, useUniwind } from 'uniwind';

import { CompareScreen } from '../lib/compare-screen';

const screens = ['button', 'form', 'controls', 'display', 'navigation', 'sheet', 'content', 'actions', 'inputs', 'calendar', 'charts', 'icons'] as const;

// TEMPORARY list of the comparison screens. Replaced by the real app in step 6 of PLAN.md.
export default function Home() {
  const { theme } = useUniwind();
  return (
    <CompareScreen>
      <Button buttonText={`Theme: ${theme}`} onPress={() => Uniwind.setTheme(theme === 'dark' ? 'light' : 'dark')} />
      {screens.map((name) => (
        <Button key={name} variant="outline" buttonText={name} onPress={() => router.push(`/compare/${name}`)} />
      ))}
    </CompareScreen>
  );
}
