import { baseUrl } from '@/utils/functions';
import Spline from '@splinetool/react-spline';

export const App = () => {
  return (
    <section id='hero'>
      <Spline scene={baseUrl('/assets/scene.splinecode')} className='container' />
    </section>
  );
};
