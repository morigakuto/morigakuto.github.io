import type { Metadata } from 'next';
import Home from '../Home';
import { en } from '../content';

export const metadata: Metadata = {
  title: 'Gakuto Mori',
  description: 'Gakuto Mori - M1 at Kobe University. Robot learning, autonomous driving and embodied AI.',
};

export default function Page() {
  return <Home c={en} />;
}
