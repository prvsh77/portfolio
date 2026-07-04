import { useEffect } from 'react';
import '../styles/scss/index.scss'
import type { AppProps } from 'next/app'
import { Provider } from 'react-redux';
import store from '../redux/configureStore';
import GlobalParticlesOverlay from '../components/hero/GlobalParticlesOverlay';

const App = ({ Component, pageProps }: AppProps) => {
  useEffect(() => {
    let currentScroll = 0;
    let targetScroll = 0;
    let rafId: number;

    const handleScroll = () => {
      targetScroll = window.scrollY;
    };

    const updateScroll = () => {
      currentScroll += (targetScroll - currentScroll) * 0.08; // smooth lerp factor
      document.documentElement.style.setProperty('--scroll-y', `${currentScroll}px`);
      rafId = requestAnimationFrame(updateScroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <Provider store={store}>
      <GlobalParticlesOverlay enabled />
      <Component {...pageProps} />
    </Provider>
  )
}

export default App;

