import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Leaderboard } from './components/Leaderboard';
import { Registration } from './components/Registration';
import { Rewards } from './components/Rewards';
import { Rules } from './components/Rules';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Rewards />
        <Registration />
        <Leaderboard />
        <Rules />
      </main>
      <Footer />
    </>
  );
}
