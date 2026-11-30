import type { Metadata } from 'next';
import Home from '../Home';
import Placeholder from '../Placeholder';
import { en } from '../content';
import { PUBLISHED } from '../published';

export const metadata: Metadata = {
  title: 'Gakuto Mori',
  description: 'Gakuto Mori - M1 at Kobe University. Robot learning, autonomous driving and embodied AI.',
};

export default function Page() {
  return PUBLISHED ? <Home c={en} /> : <Placeholder />;
}
