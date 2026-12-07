import { useSelector } from 'react-redux';

const DARK = {
  grid: '#1E293B',
  tick: '#94A3B8',
  bar: '#2A3B58',
  dotStroke: '#111C2E',
  cursor: 'rgba(148, 163, 184, 0.08)',
};

const LIGHT = {
  grid: '#E2E8F0',
  tick: '#64748B',
  bar: '#CBD5E1',
  dotStroke: '#FFFFFF',
  cursor: 'rgba(100, 116, 139, 0.08)',
};

export default function useChartTheme() {
  const mode = useSelector((state) => state.theme.mode);
  return mode === 'dark' ? DARK : LIGHT;
}
