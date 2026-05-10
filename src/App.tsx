import Header from './components/Header';
import Hero from './components/Hero';
import RoadmapExplorer from './components/RoadmapExplorer';
import InterviewPrep from './components/InterviewPrep';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Header />
      <main>
        <Hero />
        <RoadmapExplorer />
        <InterviewPrep />
      </main>
      <Footer />
    </div>
  );
}
