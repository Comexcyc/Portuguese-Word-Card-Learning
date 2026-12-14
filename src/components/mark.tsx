import Svg, { Path } from 'react-native-svg';

const marks: Record<string, string> = {
  '✓': 'M2 9L7 14L16 4',
  '~': 'M1 11Q5 3 9 9T17 7',
  '↻': 'M15 7A6.5 6.5 0 1 0 15 12M15 2V7H10',
  '★': 'M9 1L11 6L17 7L13 11L14 17L9 14L4 17L5 11L1 7L7 6Z',
};

export function Mark({ name, color }: { name: string; color: string }) {
  const star = name === '★';
  return (
    <Svg width={16} height={16} viewBox="0 0 18 18" accessible={false}>
      <Path d={marks[name]} stroke={color} fill={star ? color : 'none'} strokeWidth={star ? 1 : 2.4} />
    </Svg>
  );
}
