import Home from './Home';
import Placeholder from './Placeholder';
import { ja } from './content';
import { PUBLISHED } from './published';

export default function Page() {
  return PUBLISHED ? <Home c={ja} /> : <Placeholder />;
}
