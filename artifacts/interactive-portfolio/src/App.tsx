import { useEffect, useRef, useState } from 'react';
import { Route, Switch } from 'wouter';

type Panel = 'work' | 'about' | 'playground' | 'contact' | 'help' | null;

const projects = [
  { name: 'Giftbede', year: 'June 2026', detail: 'A bilingual wishlist app. Friends coordinate gifts without spoiling the surprise.', role: 'Founder, full-stack · Own product', image: '/images/giftbede.webp', tag: '1 month to build and launch', url: '/works/giftbede' },
  { name: 'Iconly Pro', year: '2019–2021', detail: 'An icon library for designers and developers, across web, desktop and Figma.', role: 'Full-stack engineer, via Piqo Design', image: '/images/iconly.webp', tag: '300,000+ users', url: '/works/iconly-pro' },
  { name: 'Campaign Lark', year: '2025–2026', detail: 'Campaign dashboard, email designer and a visual automation builder.', role: 'Senior front-end developer, freelance', image: '/images/campaign-lark.png', tag: 'Email, automation, product UI', url: '/works/campaign-lark' },
  { name: 'Solsta', year: '2025', detail: 'Rebrand and new app interface for a DevOps platform for game studios.', role: 'Senior front-end developer, freelance', image: '/site-assets/projects/solsta/mission-control.webp', tag: 'DevOps for games', url: '/works/solsta' },
  { name: 'Maileroo', year: '2023–2025', detail: 'Sales pages and dashboard UI for an email delivery platform.', role: 'Senior front-end developer', image: '/site-assets/projects/maileroo/overview.webp', tag: 'Email delivery', url: '/works/maileroo' },
  { name: 'Wassieverse Canvas', year: '2019–2021', detail: 'A browser 3D editor for posing and rendering NFT characters.', role: 'Graphics engineer, via Piqo Design', image: '/site-assets/projects/wassie/wassies.jpg', tag: 'Browser-based 3D', url: '/works/wassieverse-canvas' },
  { name: 'Laelaps', year: '2019–2021', detail: 'A scroll-driven 3D landing page with custom WebGL effects.', role: 'Graphics engineer, via Piqo Design', image: '/site-assets/projects/laelaps/cover.png', tag: 'WebGL / interactive', url: '/works/laelaps' },
];
const skills = ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Three.js', 'WebGL', 'Tailwind', 'Sass', 'HTML', 'CSS', 'Node.js', 'Electron', 'Cypress', 'AWS', 'Docker', 'Webflow', 'stack.app'];
const experience = [
  ['Jun 2026', 'Giftbede', 'Founder, full-stack · Own product'],
  ['Dec 2025 – Apr 2026', 'Campaign Lark', 'Senior front-end · Freelance'],
  ['Oct 2025 – Dec 2025', 'Solsta', 'Senior front-end · Freelance'],
  ['May 2025 – Oct 2025', 'Tapsi Doctor', 'Senior front-end · On-site'],
  ['Oct 2023 – May 2025', 'Snapp Pay', 'Senior front-end · Hybrid — product UI for buy now, pay later inside the Snapp super-app.'],
  ['Jan 2023 – Oct 2023', 'Maileroo', 'Senior front-end · Remote, Melbourne'],
  ['Feb 2021 – Jan 2023', 'Fair Art Fair', 'Software developer · Remote, London'],
  ['Jan 2019 – Feb 2021', 'Piqo Design', 'Full-stack engineer · Remote — agency work including Krew Studios and Iconly Pro.'],
];
const games = [
  ['Battle Town', 'Brick-city tank battles, in campaign or survival mode.', 'https://www.c-na.dev/tank'],
  ['Space Intruders', 'Hold the line against waves of descending intruders.', 'https://www.c-na.dev/space-invader'],
  ['Tetrablox', 'Stack falling blocks, clear lines, chase the high score.', 'https://www.c-na.dev/tetris'],
  ['Chomp-Man', 'Clear the maze and stay one corner ahead of the ghosts.', 'https://www.c-na.dev/pac-man'],
  ['Snake', 'Eat, grow longer, and never bite your own tail.', 'https://www.c-na.dev/snake'],
];
const quotes = [
  ['“I’ve been working with Sina for the past three years now, and during this time, he has contributed to at least 4 of my projects. He has consistently been my go to frontend developer whenever I need someone reliable, skilled, and proactive. I never have to chase him for updates or worry about follow through.”', 'Areeb Majeed', 'Co-founder, Maileroo'],
  ['“Had the pleasure of working with Sina on several design and development projects. He was responsive, fast with iterations, and consistently delivered high-quality work! I definitely recommend.”', 'Andrea Montgomery', 'DevOps for Games'],
  ['“Sina is the absolute wizard when it comes to developing intuitive and new ideas, there’s absolutely zero chance that he wouldn’t be able to develop a complex design that you hand over to him.”', 'Mahdi Gharib', 'Senior Product Designer'],
  ['“Working with Sina was a great experience. We used to be teammates in willow team. Sina is a fullstack developer and can manage and develop complex systems by himself.”', 'Mahdi Heidarikia', 'Engineering teammate'],
];

function Portfolio() {
  const [panel, setPanel] = useState<Panel>(null);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const dialogRef = useRef<HTMLElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const previousPanelRef = useRef<Panel>(null);

  useEffect(() => {
    if (!panel) {
      if (previousPanelRef.current) previousFocusRef.current?.focus();
      previousPanelRef.current = null;
      previousFocusRef.current = null;
      return;
    }

    if (!previousPanelRef.current) {
      previousFocusRef.current = document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    }
    previousPanelRef.current = panel;

    const dialog = dialogRef.current;
    const focusable = dialog?.querySelector<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    (focusable ?? dialog)?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setPanel(null);
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      ));
      if (items.length === 0) {
        event.preventDefault();
        dialog.focus();
      } else if (event.shiftKey && document.activeElement === items[0]) {
        event.preventDefault();
        items[items.length - 1].focus();
      } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
        event.preventDefault();
        items[0].focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [panel]);

  const open = (which: Exclude<Panel, null>) => setPanel(which);
  const close = () => setPanel(null);

  return (
    <main className="desk-stage">
      <picture><source media="(max-width: 700px)" srcSet="/site-assets/stills/hero-mobile.webp" /><img className="desk-image" src="/images/desk-hero.webp" alt="A warm, detailed retro computer desk with a beige Macintosh, game console, shelves and tiny curios." /></picture>
      <h1 className="visually-hidden">Sina Gholizadeh — senior front-end developer</h1>
      <button className="hotspot work" aria-label="Macintosh — selected work" title="Work" onClick={() => open('work')} data-testid="hotspot-work" />
      <button className="hotspot about" aria-label="Magazine and books — about Sina" title="About" onClick={() => open('about')} data-testid="hotspot-about" />
      <button className="hotspot play" aria-label="Super Nintendo — playground" title="Playground" onClick={() => open('playground')} data-testid="hotspot-playground" />
      <button className="hotspot contact" aria-label="Email terminal — contact" title="Contact" onClick={() => open('contact')} data-testid="hotspot-contact" />
      <button className="hotspot games" aria-label="Game Boy — games" title="Games" onClick={() => open('playground')} data-testid="hotspot-games" />
      <nav className="desk-controls" aria-label="Desk controls">
        <a href="https://www.c-na.dev/" data-testid="link-back-site">← Back to site</a>
        <button onClick={() => setSoundEnabled((enabled) => !enabled)} aria-pressed={soundEnabled} aria-label={soundEnabled ? 'Sound on; no audio track is available' : 'Sound off; no audio track is available'} data-testid="button-sound">{soundEnabled ? 'Sound: on' : 'Sound: off'}</button>
        <button onClick={() => open('help')} aria-label="Help and navigation guide" data-testid="button-help">?</button>
        <button onClick={() => close()} aria-current={!panel ? 'page' : undefined} data-testid="button-the-desk">The desk</button>
      </nav>

      {panel && <div className="overlay" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}>
        <section ref={dialogRef} className="sheet" role="dialog" aria-modal="true" aria-label={`${panel} portfolio section`} tabIndex={-1}>
          <div className="sheet-head"><span>◈ &nbsp; SINA GHOLIZADEH &nbsp; / &nbsp; {panel}</span><button className="close" onClick={close} aria-label="Close section" data-testid="button-close">×</button></div>
          <div className="sheet-body">
            {panel === 'work' && <Work />}
            {panel === 'about' && <About />}
            {panel === 'playground' && <Playground />}
            {panel === 'contact' && <Contact />}
            {panel === 'help' && <Help open={open} />}
          </div>
        </section>
      </div>}
    </main>
  );
}

function Work() {
  return <><div className="section-kicker">01 / Work</div><h2>Selected work</h2><p className="lead">Seven products I built or led the frontend for, from an icon library with 300,000 users to email tools.</p>
    <div className="projects">{projects.map((project, index) => <a className="project" key={project.name} href={`https://www.c-na.dev${project.url}`} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} case study in a new tab`} data-testid={`project-${index}`}>
      <img src={project.image} alt={`${project.name} project visual`} />
      <div className="project-copy"><b>{project.name}</b><span>{project.detail}</span><small>{project.year} · {project.tag}</small></div>
    </a>)}</div>
  </>;
}

function About() {
  return <><div className="section-kicker">02 / About</div><h2>Curious by default.</h2>
    <div className="bio-grid"><img className="portrait" src="/site-assets/about/portrait.webp" alt="Portrait of Sina Gholizadeh" />
      <div><p className="lead">Senior front-end developer, eight years in. I’ve shipped payments at Snapp Pay, healthcare at Tapsi Doctor and email tools for Maileroo. I like interfaces with a lot of state and the details you notice on the second visit.</p>
        <p className="lead">After hours: ESP32s and 3D experiments like this desk.</p>
        <h3>What I work with</h3><div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        <a className="text-link" href="/resume.pdf" target="_blank" rel="noreferrer">↗ Resume (PDF)</a>
      </div>
    </div>
    <div className="timeline"><h3>Experience · newest first</h3>{experience.map(([date, role, detail]) => <div className="timeline-row" key={role}><time>{date}</time><b>{role}</b><span>{detail}</span></div>)}</div>
    <h3>Kind words</h3><div className="quote-grid">{quotes.map(([quote, person, title]) => <blockquote className="quote" key={person}>{quote}<footer>{person} · {title}</footer></blockquote>)}</div>
  </>;
}

function Playground() {
  return <><div className="section-kicker">03 / Playground</div><h2>Press start.</h2><p className="lead">Five arcade games I rebuilt for this desk. Pick a cartridge, press start.</p>
    <div className="game-grid">{games.map(([name, description, url]) => <article className="game-card" key={name}><div><h3>{name}</h3><p>{description}</p></div><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Play ${name} in a new tab`}>▶ &nbsp; Play</a></article>)}</div>
    <p className="contact-note">Each cabinet opens its game in a new tab.</p>
  </>;
}

function Help({ open }: { open: (which: Exclude<Panel, null>) => void }) {
  return <><div className="section-kicker">A quick guide</div><h2>Take a look around.</h2><p className="lead">Each object opens a different part of the portfolio. Hover, focus, or tap an object to see its label.</p>
    <div className="help-links">
      <button onClick={() => open('work')}><b>Macintosh</b><span>Selected work and case studies</span></button>
      <button onClick={() => open('about')}><b>Magazine &amp; books</b><span>About, skills, experience and kind words</span></button>
      <button onClick={() => open('playground')}><b>SNES / Game Boy</b><span>Five arcade games</span></button>
      <button onClick={() => open('contact')}><b>Email terminal</b><span>Contact and social links</span></button>
    </div>
  </>;
}

function Contact() {
  return <><div className="section-kicker">05 / Contact</div><h2>Let’s make<br />something matter.</h2><p className="lead">Open to full-time roles and freelance projects, remote or relocation. The fastest way to reach me is email.</p>
    <div className="contact-list">
      <a className="contact-item" href="mailto:hi@c-na.dev"><span>Email · hi@c-na.dev</span><b>↗</b></a>
      <a className="contact-item" href="https://www.linkedin.com/in/sina-gholizadeh/" target="_blank" rel="noreferrer"><span>LinkedIn · in/sina-gholizadeh</span><b>↗</b></a>
      <a className="contact-item" href="https://github.com/sina-developer" target="_blank" rel="noreferrer"><span>GitHub · sina-developer</span><b>↗</b></a>
      <a className="contact-item" href="/resume.pdf" target="_blank" rel="noreferrer"><span>Resume · one page, PDF</span><b>↓</b></a>
    </div><p className="contact-note">Available for full-time and freelance work · Remote · Open to relocation</p>
    <div className="footer-small">© Sina Gholizadeh · Made for the curious.</div>
  </>;
}

function App() {
  return <Switch>
    <Route path="/" component={Portfolio} />
    <Route path="/explore" component={Portfolio} />
    <Route><Portfolio /></Route>
  </Switch>;
}

export default App;
