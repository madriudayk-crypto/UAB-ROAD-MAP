import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import RoadmapExplorer from './components/RoadmapExplorer';
import Portfolio from './components/Portfolio';
import InterviewPrep from './components/InterviewPrep';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg">
      <Header />
      <main>
        <Hero />
        <Services />
        <RoadmapExplorer />
        <Portfolio />
        <InterviewPrep />
        <Team />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
