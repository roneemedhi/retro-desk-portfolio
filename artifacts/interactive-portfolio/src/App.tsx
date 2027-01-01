import { useState } from 'react';
import { Redirect, Route, Switch } from 'wouter';

const roles = [
  ['2026', 'NEST Management Ltd.', 'AI Product & Strategy Consultant', 'B2B sports fintech', 'Evaluating enterprise SaaS scalability and practical AI innovation frameworks.'],
  ['2025–26', 'GLG Global', 'Executive Product Consultant', 'Expert knowledge', 'Shaping expert discovery and research workflows for a global knowledge network.'],
  ['2025', 'eComicUni', 'Chief Product Officer', 'Creator tools', 'Learning operations and creator portfolio and discovery experiences.'],
  ['2024–25', 'Vantage Circle', 'Product Management Consultant / AI Product Manager', 'Employee experience', 'Product work across Vantage Fit and the enterprise wellness website; led a 20+ cross-functional team.'],
  ['2023', 'Zuari FarmHub', 'Founding Product Manager', 'AgriTech', 'Farmer services, commerce, advice and field operations in a regional digital supply-chain ecosystem.'],
  ['2020–22', 'Khatabook', 'Product Manager', 'Small business', 'Credit ledgers, bills, commerce, payroll, cash flow and accounting workflows.'],
  ['2018–20', 'CardUp', 'Product Manager', 'Payments', 'Public site and guest checkout flow.'],
  ['2016–18', 'HealthifyMe', 'QA Engineer', 'Digital health', 'Internal expert workspace and consumer health and fitness app.'],
  ['2013–16 · 2024', 'Candida Enterprise', 'Head of Product', 'FinTech marketplace', 'B2B2C marketplace connecting 200+ distributed storage vendors, focused on reliability, performance and security.'],
  ['2012–13', 'Cisco', 'Product Analyst', 'Enterprise technology', 'Onboarding and performance dashboards spanning US, APAC and EMEA.'],
];

const projects = [
  ['Retro Coin Arena', 'A playful independent product experiment in nostalgic game loops and repeat engagement.', 'Independent concept', 'https://retro-coin-arena.replit.app/'],
  ['KritiForge AI Studio', 'An exploration of creator workflows, where generative tools meet a human-led making process.', 'Independent concept', 'https://kriti-forge-ai-studio.replit.app/kritiforge-overview/'],
  ['LivingStudy', 'A focused learning experience shaped around useful routines and clear progress.', 'Independent concept', 'https://living-study.replit.app/livingstudy-overview/'],
  ['Quant Strategy Engine', 'An independent product experiment in analytical market dashboards and quantitative strategy workflows.', 'Independent technical demo', 'https://quant-strategy-engine.replit.app/market-pulse-overview/'],
  ['Autonomous Agent Hub', 'An orchestration concept for exploring and managing self-directed AI agent workflows.', 'Independent concept', 'https://autonomous-agent-hub-roneemedhi.replit.app/relay-overview-deck/'],
  ['CareerPilot AI', 'A concept for making career planning feel more navigable and personally useful.', 'Independent concept', 'https://mycareer-pilot-ai.replit.app/'],
];

const hobbies = ['Cooking, trying new flavors', 'Travel; lived in India and the UK', 'Biographies, product strategy & behavioral economics', 'Cricket', 'Writing on AI product strategy and PM frameworks', 'Mentoring early-stage founders', '90s alt-rock', 'A daily 10-minute meditation'];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <Switch>
      <Route path="/">
        <main>
          <header className="site-header">
            <a className="wordmark" href="#top" onClick={closeMenu} aria-label="Ronee Medhi, home" data-testid="link-home"><span className="monogram">RM</span><span>Ronee Medhi<small>Product leader · Engineering roots</small></span></a>
            <button className="theme-toggle" type="button" data-theme-toggle aria-pressed="false" aria-label="Switch to dark theme"><span data-theme-label>Dark</span></button>
            <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)} data-testid="button-menu">{menuOpen ? 'Close' : 'Menu'}</button>
            <nav id="main-nav" className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
              <a href="#work" onClick={closeMenu} data-testid="nav-work">Selected work</a><a href="#about" onClick={closeMenu} data-testid="nav-about">About</a><a href="#experience" onClick={closeMenu} data-testid="nav-experience">Experience</a><a href="#fieldnotes" onClick={closeMenu} data-testid="nav-fieldnotes">Field notes</a><a className="nav-contact" href="#contact" onClick={closeMenu} data-testid="nav-contact">Get in touch <span aria-hidden="true">↗</span></a>
            </nav>
          </header>
          <section className="hero" id="top" data-testid="section-hero">
            <div className="hero-photo"><img src="/images/ron-hero.jpg" alt="Sunlit living room with leafy houseplants, warm wood and a quiet corner for thinking." /><span className="photo-caption">A little more light, a little more life.</span></div>
            <div className="hero-copy"><p className="eyebrow"><span className="status-dot" /> Head of Product · 13+ years building products that scale</p><h1>Make the complex<br /><em>feel human.</em></h1><p className="hero-intro">I started close to code. Today, I help ambitious teams turn uncertainty into products people can actually use — from enterprise SaaS and fintech to wellness, creator tools and scaled consumer products.</p>
              <div className="hero-actions"><a className="button button-dark" href="#work" data-testid="button-explore-work">Explore selected work <span aria-hidden="true">↓</span></a><a className="quiet-link" href="https://www.linkedin.com/in/roneemedhi/" target="_blank" rel="noreferrer" data-testid="link-linkedin-hero">LinkedIn <span aria-hidden="true">↗</span></a></div>
              <div className="hero-stats"><div><strong>10M+</strong><span>monthly active users scaled</span></div><div><strong>100K+</strong><span>platform users, from 0→1</span></div><div><strong>50+</strong><span>team members led</span></div></div>
              <div className="handwritten">Systems thinking.<br />Human outcomes.</div>
            </div>
          </section>
          <div className="ticker" aria-label="Product leadership across multiple industries"><div>PRODUCT LEADERSHIP <i>·</i> ENGINEERING FOUNDATION <i>·</i> USEFUL OUTCOMES <i>·</i> CLEAR DECISIONS <i>·</i> TEAMS AT THEIR BEST <i>·</i></div></div>
          <section className="work-section page-section" id="work" data-testid="section-work">
            <div className="section-heading"><div><p className="eyebrow">01 / Selected work</p><h2>Products, not slide decks.</h2></div><p>Work across real product contexts, plus a few independent explorations. No borrowed wins; just the problems, systems and decisions behind the work.</p></div>
            <div className="work-feature"><div className="feature-image"><img src="/images/ronee-professional.jpg" alt="Ronee Medhi, product leader and engineering-minded builder." /><span>From engineering roots to product leadership</span></div><div className="feature-story"><p className="eyebrow">A through-line</p><h3>Understand the system.<br /><em>Find the human need.</em></h3><p>Across payments, small-business tools, wellness, agriculture and creator experiences, my work starts with the same question: what is the next step that should feel obvious?</p><a href="#experience" className="text-arrow">See the work in context <span aria-hidden="true">↗</span></a></div></div>
            <div className="projects-heading"><h3>Independent product explorations</h3><p>Concepts and demos are labeled clearly; they are not employer case studies.</p></div>
            <div className="project-grid">{projects.map(([name, desc, label, href], i) => <a className={`project-card project-${i + 1}`} href={href} key={name} target="_blank" rel="noreferrer" aria-label={`Open ${name}, an ${label.toLowerCase()}, in a new tab`} data-testid={`project-${i + 1}`}><span className="project-number">0{i + 1}</span><span className="project-label">{label}</span><h4>{name}</h4><p>{desc}</p><span className="project-arrow" aria-hidden="true">↗</span></a>)}</div>
            <a className="text-arrow full-portfolio" href="https://productbyronee.com/" target="_blank" rel="noreferrer" data-testid="link-full-portfolio">Explore the full project portfolio <span aria-hidden="true">↗</span></a>
          </section>
          <section className="about-section page-section" id="about" data-testid="section-about">
            <div className="about-image"><img src="/images/ronee-casual.jpg" alt="Ronee outdoors, in a blue jacket." /><div className="image-stamp">Curious<br />by nature</div></div>
            <div className="about-copy"><p className="eyebrow">02 / The person behind the product</p><h2>Close to the code.<br /><em>Close to people.</em></h2><p className="about-lead">I like understanding how a system works, then making its next step clear to the person using it.</p><p>I partner with ambitious teams to bring shape to uncertainty. I care about useful outcomes, clear decisions and creating the conditions for people to do their best work. Engineering gave me a practical baseline; product leadership gave me a broader view of what a good outcome can mean.</p><div className="education"><span className="edu-mark">MBA</span><span><b>University of Nottingham</b><small>MBA, Entrepreneurship &amp; Innovation · 2025–26<br />MBA Student Representative</small></span></div>
              <div className="interests"><p className="eyebrow">Away from the roadmap</p><ul>{hobbies.map((hobby) => <li key={hobby}>{hobby}</li>)}</ul></div>
            </div>
          </section>
          <section className="experience-section page-section" id="experience" data-testid="section-experience">
            <div className="section-heading"><div><p className="eyebrow">03 / Experience</p><h2>A career in useful things.</h2></div><p>Different industries, different constraints. The same curiosity about how products earn a place in someone's day.</p></div>
            <div className="timeline">{roles.map(([period, company, title, domain, desc], index) => <article className="timeline-item" key={company}><div className="timeline-date">{period}</div><div className="timeline-marker">{index < roles.length - 1 ? <span /> : null}</div><div className="timeline-content"><div className="role-top"><h3>{company}</h3><span>{domain}</span></div><p className="role-title">{title}</p><p>{desc}</p></div></article>)}</div>
          </section>
          <section className="fieldnotes-section page-section" id="fieldnotes" data-testid="section-fieldnotes">
            <div className="fieldnotes-intro"><p className="eyebrow">04 / A considered living</p><h2>Good ideas need<br /><em>good light.</em></h2><p>Product is my work. This is the editorial corner: a small collection of thoughts on light, plants and the things we choose to live with.</p><span className="editorial-note">An occasional window-side note, not a second portfolio.</span></div>
            <article className="editorial-card plant-card"><img src="/images/plant-light-guide.jpg" alt="Houseplants gathered by windows with different qualities of daylight." /><div className="editorial-copy"><p className="eyebrow">Field note 01 · Plants &amp; light</p><h3>Watch the sun before you pick the plant.</h3><p>A room can look bright to us and still be dim for a plant. Notice how sunlight moves through the day; north-facing windows tend to be gentler, east windows offer soft morning light, west brings stronger afternoon sun, and south is brightest in the article's northern-hemisphere context.</p><p>Think in terms of no, low, indirect, bright-indirect, direct indoor and direct outdoor light. And go slowly when moving an indoor plant outside: the change can be a shock.</p><a href="https://bobbyberk.com/how-to-match-plants-to-your-homes-light/" target="_blank" rel="noreferrer" className="source-link" data-testid="link-plant-source">Read the original guide at Bobby Berk <span aria-hidden="true">↗</span></a><small>Editorial summary; ideas attributed to Bobby Berk. Image is original.</small></div></article>
            <article className="editorial-card nostalgia-card"><div className="editorial-copy"><p className="eyebrow">Field note 02 · The return edit</p><h3>Keep the good bones.<br />Skip the costume.</h3><p>I'm here for a confident wallpaper accent, brushed brass, colored glass with a point of view, and pattern mixing that feels collected rather than busy. Wood paneling can work when it's warm and considered; classic statement tile is worth bringing back.</p><p>Chrome belongs as a small accent, not the whole plot. Sponge painting, chair-rail wallpaper borders, country-blue kitchens, Tuscan-everything and bathroom carpet can stay in the archive.</p><a href="https://bobbyberk.com/90s-and-2000s-design-trends-coming-back/" target="_blank" rel="noreferrer" className="source-link" data-testid="link-nostalgia-source">Read the original trend piece at Bobby Berk <span aria-hidden="true">↗</span></a><small>My edit, inspired by an article by Bobby Berk. Image is original.</small></div><img src="/images/nostalgia-edit.jpg" alt="A modern living room with warm wood paneling, curated colored glass and bold geometric wallpaper." /></article>
            <p className="source-disclaimer">These are my paraphrased editorial notes, not authored by Ronee. Plant guidance and trend references are attributed and linked to their original publisher.</p>
          </section>
          <section className="closing" id="contact" data-testid="section-contact"><div className="closing-photo"><img src="/images/ron-hero.jpg" alt="" /></div><div className="closing-content"><p className="eyebrow">05 / Let’s talk</p><h2>Bring me the<br /><em>messy middle.</em></h2><p>I’m interested in ambitious problems, thoughtful teams and products that make a real difference.</p><a className="button button-light" href="mailto:roneemedhi@gmail.com" data-testid="link-email">Email Ronee <span aria-hidden="true">↗</span></a><div className="social-links"><a href="https://www.linkedin.com/in/roneemedhi/" target="_blank" rel="noreferrer" data-testid="link-linkedin">LinkedIn ↗</a><a href="https://x.com/medhironee" target="_blank" rel="noreferrer" data-testid="link-x">X ↗</a><a href="https://productbyronee.com/" target="_blank" rel="noreferrer" data-testid="link-portfolio">Productbyronee.com ↗</a></div></div></section>
          <footer className="site-footer"><a className="footer-brand" href="#top" data-testid="link-footer-home">RM <span>Ronee Medhi</span></a><span>Useful outcomes. Clear decisions. Good light.</span><span>© {new Date().getFullYear()} Ronee Medhi</span></footer>
        </main>
      </Route>
      <Route path="/explore"><Redirect to="/" /></Route>
      <Route><main><header className="site-header"><a className="wordmark" href="/" data-testid="link-home"><span className="monogram">RM</span><span>Ronee Medhi<small>Product leader · Engineering roots</small></span></a></header><div className="alias-note"><p className="eyebrow">404 / Nothing here</p><h1>Let's get<br /><em>back to useful.</em></h1><a className="button button-dark" href="/" data-testid="link-404-home">Return to the portfolio ↗</a></div></main></Route>
    </Switch>
  );
}

export default App;
