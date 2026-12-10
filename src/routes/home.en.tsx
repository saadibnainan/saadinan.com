import {Home} from '../components/Home';
import {metaFor} from '../lib/content';

export const meta = () => metaFor('en');
export default function HomeEn() {
  return <Home lang="en" />;
}
