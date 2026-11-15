'use client';

import { DictationField, type DictationFieldProps } from '@bitbaum/chatkit/react';
import '@bitbaum/chatkit/styles.css';

/**
 * Every prose box in PrintCraft is chatkit's DictationField: the microphone,
 * 16px text and the label/hint/error wiring belong to the package
 * (fleet AGENTS.md, "The experience belongs to the package"). Pass `label`
 * instead of wrapping it in a `<Label>`.
 */
function Textarea(props: DictationFieldProps) {
  return <DictationField {...props} />;
}

export { Textarea };
