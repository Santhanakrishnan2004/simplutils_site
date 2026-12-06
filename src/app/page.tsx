import Link from "next/link";
import { Toolbox } from "@/components/toolbox";

const pypiUrl = "https://pypi.org/project/simplutils/";

export default function Home() {
  return (
    <>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="simplutils home">
          <span className="brand-mark" aria-hidden="true">s</span>
          <span>simpl<span className="brand-accent">utils</span></span>
          <span className="brand-version">.dev</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#utilities">Utilities</a>
          <a href="#playground">Playground</a>
          <a href="#install">Install</a>
        </nav>
        <a className="header-link" href={pypiUrl} target="_blank" rel="noreferrer">
          View on PyPI <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> THE FRIENDLY DEVELOPER TOOLBOX</p>
            <h1>Small utilities.<br />Less <span>busywork.</span></h1>
            <p className="hero-description">
              Everyday Python helpers for the jobs that keep interrupting your
              flow. Use them from your terminal, a script, or the interactive
              menu.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#utilities">
                Explore the utilities <span aria-hidden="true">↓</span>
              </a>
              <a className="button button-light" href={pypiUrl} target="_blank" rel="noreferrer">
                Get it on PyPI <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="hero-meta">
              <span><b>53</b> utilities</span>
              <span className="meta-divider" />
              <span><b>16</b> groups</span>
              <span className="meta-divider" />
              <span>Python 3.9+</span>
            </div>
          </div>

          <div className="hero-art" aria-label="A preview of the simplutils command line">
            <div className="art-glow" aria-hidden="true" />
            <div className="terminal-card">
              <div className="terminal-top">
                <div className="terminal-dots" aria-hidden="true"><i /><i /><i /></div>
                <span>simplutils — quick start</span>
                <span className="terminal-live">READY</span>
              </div>
              <div className="terminal-content">
                <p><span className="terminal-prompt">$</span> pip install simplutils</p>
                <p className="terminal-comment"># then, turn busywork into one command</p>
                <p><span className="terminal-prompt">$</span> simplutils slugify &quot;Héllo, World!&quot;</p>
                <p className="terminal-output">hello-world</p>
                <div className="terminal-rule" />
                <p><span className="terminal-prompt">$</span> simplutils list</p>
                <div className="terminal-pills">
                  <span>encode</span><span>convert</span><span>protect</span><span>and more</span>
                </div>
              </div>
            </div>
            <div className="floating-badge badge-one"><span>✳</span> OFFLINE-FIRST</div>
            <div className="floating-badge badge-two"><span>53</span> LITTLE HELPERS</div>
            <span className="art-orbit orbit-one" aria-hidden="true" />
            <span className="art-orbit orbit-two" aria-hidden="true" />
          </div>
        </section>

        <section className="value-strip" aria-label="Package features">
          <div><span className="value-icon">01</span><p><strong>One install</strong><small>One friendly toolbox</small></p></div>
          <div><span className="value-icon">02</span><p><strong>Four ways to use</strong><small>Python · CLI · menu · local UI</small></p></div>
          <div><span className="value-icon">03</span><p><strong>Privacy-minded</strong><small>Most tools run offline</small></p></div>
          <div><span className="value-icon">04</span><p><strong>Extras when needed</strong><small>Install only what you use</small></p></div>
        </section>

        <section className="local-ui-callout" aria-labelledby="local-ui-heading">
          <div className="local-ui-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> ALSO INCLUDED IN THE PYTHON PACKAGE</p>
            <h2 id="local-ui-heading">Want the basic UI on your own machine?</h2>
            <p>
              simplutils includes a local web interface with a searchable tool
              list, inputs, options, and downloadable file results. It runs on
              your computer—not as a Python server on this Vercel site.
            </p>
            <span className="local-ui-address">Opens at http://localhost:8080</span>
          </div>
          <div className="local-ui-commands">
            <div>
              <span>01</span>
              <code>pip install &quot;simplutils[ui]&quot;</code>
            </div>
            <div>
              <span>02</span>
              <code>simplutils ui</code>
            </div>
            <p>Optional: <code>simplutils ui --port 9000</code></p>
          </div>
        </section>

        <Toolbox />

        <section className="install-section" id="install">
          <div className="install-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> START IN A MINUTE</p>
            <h2>Make the next tiny task easier.</h2>
            <p>
              Install the core package for everyday text and data tools. Add
              optional extras only when you need files, images, PDFs, QR codes,
              or the local web UI.
            </p>
            <a className="button button-light" href={pypiUrl} target="_blank" rel="noreferrer">
              Read the full guide on PyPI <span aria-hidden="true">↗</span>
            </a>
          </div>
          <div className="install-terminal">
            <span className="install-label">YOUR TERMINAL</span>
            <code><span>$</span> python -m pip install simplutils</code>
            <code><span>$</span> simplutils list</code>
            <code><span>$</span> simplutils b64-encode &quot;hello world&quot;</code>
            <p><span className="terminal-prompt">↳</span> aGVsbG8gd29ybGQ=</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <Link className="brand" href="/" aria-label="simplutils home">
          <span className="brand-mark" aria-hidden="true">s</span>
          <span>simpl<span className="brand-accent">utils</span></span>
        </Link>
        <p>Made to make repetitive work a little less repetitive.</p>
        <div>
          <a href={pypiUrl} target="_blank" rel="noreferrer">PyPI ↗</a>
          <a href="https://github.com/Santhanakrishnan2004/simpl_utils" target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </footer>
    </>
  );
}
