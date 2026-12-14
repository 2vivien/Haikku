import { useMemo, useState, type ReactElement } from 'react';
import { createAvatar } from './index';
import { createSeed } from '../../../features/avatar/engine/seed';
import type { AvatarOptions } from '../../../features/avatar/engine/options';

export interface AvatarProps extends AvatarOptions {
  readonly className?: string;
  readonly alt?: string;
}

export function Avatar(props: AvatarProps): ReactElement {
  const {
    seed, size, format, mode, gender, framing, style, expression,
    glasses, outfit, bgColor, skinColor, hairColor, accentColor,
    className, alt,
  } = props;
  const [generatedSeed] = useState(createSeed);
  const stableSeed = seed ?? generatedSeed;

  const result = useMemo(() => {
    const options: AvatarOptions = {
      seed: stableSeed,
      ...(size === undefined ? {} : { size }),
      ...(format === undefined ? {} : { format }),
      ...(mode === undefined ? {} : { mode }),
      ...(gender === undefined ? {} : { gender }),
      ...(framing === undefined ? {} : { framing }),
      ...(style === undefined ? {} : { style }),
      ...(expression === undefined ? {} : { expression }),
      ...(glasses === undefined ? {} : { glasses }),
      ...(outfit === undefined ? {} : { outfit }),
      ...(bgColor === undefined ? {} : { bgColor }),
      ...(skinColor === undefined ? {} : { skinColor }),
      ...(hairColor === undefined ? {} : { hairColor }),
      ...(accentColor === undefined ? {} : { accentColor }),
    };
    return createAvatar(options);
  }, [stableSeed, size, format, mode, gender, framing, style, expression,
    glasses, outfit, bgColor, skinColor, hairColor, accentColor]);

  return <img src={result.dataUri} alt={alt} width={result.config.size} height={result.config.size} className={className} />;
}
