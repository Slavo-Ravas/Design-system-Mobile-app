import { View, type ViewProps } from 'react-native';

import { cn } from '../../lib/cn';

type Ratio = `${number}:${number}`;

export type AspectRatioProps = ViewProps & {
  /** Width to height, for example `16:9`. */
  ratio?: Ratio;
  className?: string;
};

/** Takes the available width and works out the height. Clips what is inside. */
export function AspectRatio({ ratio = '1:1', className, style, ...props }: AspectRatioProps) {
  const [width = 1, height = 1] = ratio.split(':').map(Number);
  return <View style={[{ aspectRatio: width / height }, style]} className={cn('w-full overflow-hidden rounded-md bg-muted', className)} {...props} />;
}
