import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { MotionLink } from "@/components/motion-link";
import { products, services, site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section aria-labelledby="hero-title" className="hero" id="top">
          <div className="hero__content page-wrap">
            <p className="eyebrow"><span aria-hidden="true" />{site.positioning}</p>
            <h1 id="hero-title">Solve real<br /><span>problems.</span></h1>
            <p className="hero__intro">{site.philosophy}</p>
            <div className="hero__actions">
              <MotionLink className="button button--dark" href="/services">Explore what we do <span aria-hidden="true">↘</span></MotionLink>
              <MotionLink className="text-link" href="/contact">Start a conversation <span aria-hidden="true">→</span></MotionLink>
            </div>
            <p className="hero__note"><span aria-hidden="true" />Truth. Excellence. Accountability. Trust.</p>
          </div>
          <div aria-hidden="true" className="hero-art">
            <div className="hero-art__orbit hero-art__orbit--outer" />
            <div className="hero-art__orbit hero-art__orbit--inner" />
            <div className="hero-art__core"><span className="hero-art__core-symbol">P<span>.</span></span><span className="hero-art__core-label">Ideas in motion</span></div>
            <span className="hero-art__node hero-art__node--one">01 <i>Think</i></span>
            <span className="hero-art__node hero-art__node--two">02 <i>Make</i></span>
            <span className="hero-art__node hero-art__node--three">03 <i>Improve</i></span>
            <span className="hero-art__spark hero-art__spark--one" />
            <span className="hero-art__spark hero-art__spark--two" />
          </div>
          <div className="hero__edge page-wrap"><span>Digital product solutions</span><span>Technology for meaningful progress</span></div>
        </section>

        <section aria-labelledby="about-title" className="section about" id="about">
          <div className="page-wrap about__grid">
            <div className="about__stamp" aria-hidden="true"><span>PF</span><i>Technology<br />with purpose</i></div>
            <div>
              <SectionHeading id="about-title" eyebrow="A little about us" title="Built on integrity. Focused on outcomes." />
              <p className="body-copy">{site.name} brings software engineering and practical product thinking to real business problems. We believe technology should solve meaningful challenges, protect the people who use it and deliver outcomes that can be understood and measured.</p>
              <p className="body-copy body-copy--muted">Our work is guided by truth, excellence, accountability and trust. We communicate clearly about what is available, what is in development and what still needs to be proven.</p>
              <a className="text-link text-link--green" href="/about">Discover what guides us <span aria-hidden="true">→</span></a>
            </div>
          </div>
        </section>

        <section aria-labelledby="services-title" className="section services" id="services">
          <div className="page-wrap">
            <SectionHeading id="services-title" eyebrow="What we work on" title="Technology should move work forward." description="We focus on the practical outcomes behind a technology decision, from a clearer customer experience to a more capable operation." />
            <div className="services__grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <span className="service-card__number">0{index + 1}</span>
                  <span aria-hidden="true" className="service-card__mark">{service.mark}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <span className="service-card__outcome"><span>OUTCOME</span>{service.outcome}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="products-title" className="section products" id="products">
          <div className="page-wrap">
            <div className="products__top">
              <SectionHeading id="products-title" eyebrow="Our product directory" title="Independent products. Shared purpose." description="A growing portfolio of product ideas. Each product has its own direction and development journey." />
              <span className="products__index">PRODUCTS<br />/ 03</span>
            </div>
            <div className="product-list">
              {products.map((product, index) => (
                <article className="product-row" key={product.name}>
                  <span className="product-row__index">0{index + 1}</span>
                  <div className="product-row__identity"><span aria-hidden="true" className={`product-row__symbol product-row__symbol--${index + 1}`} />
                    <div><h3>{product.name}</h3><span>{product.category}</span></div>
                  </div>
                  <p className="product-row__description">{product.description}</p>
                  <span className="status-pill"><i aria-hidden="true" />{product.status}</span>
                </article>
              ))}
            </div>
            <p className="products__footnote">Public capabilities and release details will be added when verified.</p>
          </div>
        </section>

        <section aria-labelledby="portfolio-title" className="section portfolio" id="portfolio">
          <div className="page-wrap portfolio__grid">
            <div className="portfolio__visual" aria-hidden="true">
              <div className="portfolio__visual-top"><span>CASE STUDIES / PENDING</span><span>—</span></div>
              <div className="portfolio__visual-center"><span>Work in<br />progress<span className="portfolio__period">.</span></span><i /></div>
              <div className="portfolio__visual-bottom"><span>Real work deserves<br />real details.</span><span>DETAILS IN PREPARATION</span></div>
            </div>
            <div className="portfolio__copy">
              <SectionHeading id="portfolio-title" eyebrow="Portfolio" title="The work should speak for itself." />
              <p className="body-copy">We’re preparing a portfolio with verified project details and outcomes. Until those materials are ready, we won’t present unconfirmed projects or results as company work.</p>
              <span className="portfolio__status"><span aria-hidden="true" />Case studies in preparation</span>
            </div>
          </div>
        </section>

        <section aria-labelledby="engineering-title" className="engineering" id="engineering">
          <div className="page-wrap engineering__inner">
            <SectionHeading id="engineering-title" eyebrow="Engineering mindset" title="Good engineering is a way of thinking." description="We bring a clear problem definition, careful technical decisions and a focus on usefulness to every stage of building." light />
            <div className="engineering__principles">
              <article><span>01</span><h3>Understand first</h3><p>Start with the people, constraints and real work behind the problem.</p></article>
              <article><span>02</span><h3>Build with intent</h3><p>Choose technology to serve the outcome, with room to adapt as needs change.</p></article>
              <article><span>03</span><h3>Make progress visible</h3><p>Keep decisions understandable and move forward in useful, reviewable steps.</p></article>
            </div>
            <div className="engineering__footer"><span>Product engineering · Digital experiences · AI &amp; automation</span><span aria-hidden="true">PF—01</span></div>
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact" id="contact">
          <div className="page-wrap contact__inner">
            <p className="eyebrow"><span aria-hidden="true" />The next useful thing</p>
            <h2 id="contact-title">Have a meaningful<br />problem to solve<span>.</span></h2>
            <p>Tell us what you are trying to achieve. You can contact Pupafixa directly by WhatsApp, email or Facebook.</p>
            <MotionLink className="button button--dark" href="/contact">Contact Pupafixa <span aria-hidden="true">↗</span></MotionLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
