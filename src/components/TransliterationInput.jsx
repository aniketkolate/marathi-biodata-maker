import { useLayoutEffect, useRef, useState } from 'react';
import { transliterateMarathi } from '../utils/transliterateMarathi';

const toMarathi = (value) => /[a-z0-9]/i.test(value) ? transliterateMarathi(value) : value;

const rawIndexAtOutputOffset = (raw, outputOffset) => {
  if (outputOffset <= 0) return 0;
  let closestIndex = raw.length;
  let closestDistance = Infinity;
  for (let index = 0; index <= raw.length; index += 1) {
    const distance = Math.abs(toMarathi(raw.slice(0, index)).length - outputOffset);
    if (distance < closestDistance) {
      closestDistance = distance;
      closestIndex = index;
    }
  }
  return closestIndex;
};

export default function TransliterationInput({ value, onChange, ...props }) {
  const initialValue = typeof value === 'string' ? value : '';
  const [displayValue, setDisplayValue] = useState(initialValue);
  const input = useRef(null);
  const rawValue = useRef(initialValue);
  const displayRef = useRef(initialValue);
  const emittedValue = useRef(initialValue);
  const pendingSelection = useRef(null);

  useLayoutEffect(() => {
    const currentValue = typeof value === 'string' ? value : '';
    if (currentValue !== emittedValue.current) {
      rawValue.current = currentValue;
      displayRef.current = currentValue;
      emittedValue.current = currentValue;
      setDisplayValue(currentValue);
    }
  }, [value]);

  useLayoutEffect(() => {
    if (pendingSelection.current && input.current) {
      const [start, end] = pendingSelection.current;
      input.current.setSelectionRange(start, end);
      pendingSelection.current = null;
    }
  }, [displayValue]);

  const handleChange = (event) => {
    const nextDisplay = event.target.value;
    if (event.nativeEvent.isComposing) {
      rawValue.current = nextDisplay;
      displayRef.current = nextDisplay;
      emittedValue.current = nextDisplay;
      setDisplayValue(nextDisplay);
      onChange(nextDisplay);
      return;
    }
    const oldDisplay = displayRef.current;
    let prefix = 0;
    while (prefix < oldDisplay.length && prefix < nextDisplay.length && oldDisplay[prefix] === nextDisplay[prefix]) prefix += 1;
    let suffix = 0;
    while (suffix < oldDisplay.length - prefix && suffix < nextDisplay.length - prefix &&
      oldDisplay[oldDisplay.length - 1 - suffix] === nextDisplay[nextDisplay.length - 1 - suffix]) suffix += 1;

    const raw = rawValue.current;
    const rawStart = prefix === oldDisplay.length ? raw.length : rawIndexAtOutputOffset(raw, prefix);
    const rawEnd = oldDisplay.length - suffix === oldDisplay.length
      ? raw.length
      : rawIndexAtOutputOffset(raw, oldDisplay.length - suffix);
    const inserted = nextDisplay.slice(prefix, nextDisplay.length - suffix);
    const updatedRaw = raw.slice(0, rawStart) + inserted + raw.slice(rawEnd);
    const updatedDisplay = toMarathi(updatedRaw);
    const rawCursor = rawStart + inserted.length;

    rawValue.current = updatedRaw;
    displayRef.current = updatedDisplay;
    emittedValue.current = updatedDisplay;
    const cursor = toMarathi(updatedRaw.slice(0, rawCursor)).length;
    pendingSelection.current = [cursor, cursor];
    setDisplayValue(updatedDisplay);
    onChange(updatedDisplay);
  };

  return <input {...props} ref={input} value={displayValue} onChange={handleChange} />;
}