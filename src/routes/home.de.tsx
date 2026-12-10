import {Home} from '../components/Home';
import {metaFor} from '../lib/content';

export const meta = () => metaFor('de');
export default function HomeDe() {
  return <Home lang="de" />;
}
