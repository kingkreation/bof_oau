import React from 'react';
import {
  ArrowRight,
  Building2,
  CandlestickChart,
  FlaskConical,
  Landmark,
  Leaf,
  Search,
  Sparkles,
} from 'lucide-react';
import { Helmet } from 'react-helmet';
import Header from '../../components/common/Header';
import FooterSection from '../Home/FooterSection';
import Reveal from '../../components/home/Reveal';
import SectionHeading from '../../components/home/SectionHeading';

const divisions = [
  {
    icon: CandlestickChart,
    number: '01',
    name: 'Capital & Markets',
    copy: 'Core financial markets operations focusing on investment strategies, trading excellence, and corporate finance mastery.',
    teams: ['Investment Banking', 'Alternative Investments', 'Sales & Trading', 'M&A Analysis', 'Derivatives'],
  },
  {
    icon: Search,
    number: '02',
    name: 'Research & Innovation',
    copy: 'Cutting-edge financial research and technological advancement driving industry innovation.',
    teams: ['Financial Research', 'FinTech Development', 'Energy Finance', 'Infrastructure'],
  },
  {
    icon: Building2,
    number: '03',
    name: 'Operations & Advisory',
    copy: 'Strategic operations, professional development, and organizational excellence across all BOF initiatives.',
    teams: ['Management Consulting', 'Financial Operations', 'Programs & Events', 'People & Culture', 'Public Relations'],
  },
];

const subsidiaries = [
  {
    icon: Landmark,
    number: '01',
    name: 'BOF OAU Venture Capital Fund',
    subtitle: 'Student-Managed Investment Fund',
    copy: 'A pioneering platform that identifies and funds high-potential student startups, offering complete deal cycle experience from sourcing to portfolio management.',
    points: ['Startup funding (₦100K - ₦1M range)', 'Due diligence & portfolio management', 'Synergy with FinTech Hackathons', 'Co-investment opportunities'],
  },
  {
    icon: FlaskConical,
    number: '02',
    name: 'BOF OAU Quant Laboratory',
    subtitle: 'Quantitative Finance Hub',
    copy: 'A cutting-edge hub for quantitative finance featuring professional-grade tools and live market data feeds for algorithmic strategy development.',
    points: ['Python, R, MATLAB tools', 'Live market data feeds', 'Backtesting & simulation', 'Quant competitions'],
  },
  {
    icon: Leaf,
    number: '03',
    name: 'BOF OAU ESG Advisory',
    subtitle: 'Sustainable Finance Arm',
    copy: 'The sustainability arm driving responsible finance through comprehensive ESG analysis and SDG-aligned consulting projects.',
    points: ['ESG analysis (GRI, SASB frameworks)', 'Campus sustainability initiatives', 'SDG-aligned consulting', 'Impact measurement'],
  },
];

const Structure: React.FC = () => {
  return (
    <>
      <Helmet><title>Our Structure — BOF OAU</title><meta name="description" content="Explore the departments and people that make BOF OAU work." /></Helmet>
      <Header />
      <main id="main-content">
        <section className="inner-page-hero inner-page-hero--compact"><div className="shell inner-page-hero__layout"><Reveal><span className="eyebrow eyebrow--dark">How we work</span><h1>A structure that turns curiosity into practice.</h1><p>BOF OAU is a cross-functional community. Every department gives students a different way to build, contribute, and lead.</p></Reveal><Reveal className="inner-page-hero__visual inner-page-hero__visual--small" delay={0.1}><img src="/images/img_rectangle_3.png" alt="BOF OAU event" width="760" height="540" /><span>One bureau · many paths</span></Reveal></div></section>
        <section className="section section--light">
          <div className="shell">
            <Reveal>
              <SectionHeading
                eyebrow="Our core divisions"
                title="Three arms. One bureau."
                description="Three specialized divisions cover the major disciplines of modern finance while giving every analyst a clear place to learn, contribute, and lead."
                align="center"
              />
            </Reveal>
            <div className="structure-grid">
              {divisions.map((division, index) => {
                const Icon = division.icon;
                return (
                  <Reveal key={division.name} delay={index * 0.05}>
                    <article className="structure-card">
                      <div className="structure-card__top">
                        <span className="icon-tile"><Icon size={20} /></span>
                        <span>{division.number}</span>
                      </div>
                      <h3>{division.name}</h3>
                      <p>{division.copy}</p>
                      <div className="structure-tags">
                        {division.teams.map((team) => <span className="structure-tag" key={team}>{team}</span>)}
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <section className="section section--sage">
          <div className="shell">
            <Reveal>
              <SectionHeading
                eyebrow="Internal subsidiaries"
                title="Built for hands-on finance."
                description="BOF OAU transcends traditional classroom learning through student-led subsidiaries that give analysts practical experience across three critical areas of modern finance."
                align="center"
              />
            </Reveal>
            <div className="subsidiary-grid">
              {subsidiaries.map((subsidiary, index) => {
                const Icon = subsidiary.icon;
                return (
                  <Reveal key={subsidiary.name} delay={index * 0.06}>
                    <article className="subsidiary-card">
                      <div className="subsidiary-card__number"><Icon size={19} /> <span>{subsidiary.number}</span></div>
                      <h3>{subsidiary.name}</h3>
                      <p className="subsidiary-card__subtitle">{subsidiary.subtitle}</p>
                      <p>{subsidiary.copy}</p>
                      <ul>{subsidiary.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <section className="section section--light">
          <div className="shell structure-partnership">
            <Reveal className="structure-partnership__logos">
              <span className="structure-partnership__badge">Global collaboration</span>
              <div className="structure-partnership__marks">
                <img src="/images/bof.png" alt="BOF OAU logo" />
                <span aria-hidden="true">×</span>
                <img src="/images/icis.png" alt="Imperial College Investment Society logo" />
              </div>
            </Reveal>
            <Reveal className="structure-partnership__copy" delay={0.1}>
              <span className="eyebrow">Beyond campus</span>
              <h2>Imperial College Investment Society</h2>
              <p>Our global collaboration with London&apos;s premier student finance organization enables cross-continental competitions, knowledge sharing, and networking opportunities across Africa and Europe.</p>
            </Reveal>
          </div>
        </section>
        <section className="section section--sage"><div className="shell structure-people"><Reveal><div><span className="eyebrow">The operating principle</span><h2>Different functions. One standard.</h2><p>Every department collaborates on events, competitions, and learning. That is how individual skills become collective capability.</p><a className="button button--primary" href="/#team">Meet the team <ArrowRight size={17} /></a></div></Reveal><Reveal className="structure-quote" delay={0.1}><Sparkles size={24} /><blockquote>“The best work happens when the room is ambitious and generous at the same time.”</blockquote><span>— The BOF OAU way</span></Reveal></div></section>
      </main>
      <FooterSection />
    </>
  );
};

export default Structure;

