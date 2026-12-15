import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

export function Reveal({ children, className = "", as: Tag = "div" }) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;

    if (!("IntersectionObserver" in window)) {
      element.classList.add("is-visible");
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={`reveal ${className}`}>
      {children}
    </Tag>
  );
}

export function PageHero({ kicker, title, accent, description, index }) {
  return (
    <section className="page-hero section-shell">
      <div className="hero-grid" aria-hidden="true" />
      <div className="eyebrow">
        <span className="pulse" />
        {kicker}
      </div>
      <h1>
        {title}
        {accent && <span className="accent-text">{accent}</span>}
      </h1>
      <div className="page-hero-bottom">
        <p>{description}</p>
        <span className="page-index">{index}</span>
      </div>
    </section>
  );
}

export function SectionHeading({ kicker, title, accent, aside }) {
  return (
    <Reveal className="section-heading">
      <div>
        <div className="section-kicker">{kicker}</div>
        <h2>
          {title}
          {accent && <span className="muted">{accent}</span>}
        </h2>
      </div>
      {aside && <p className="section-aside">{aside}</p>}
    </Reveal>
  );
}

export function ArrowLink({ to, children, external = false, className = "" }) {
  const content = (
    <>
      {children}
      <span aria-hidden="true">↗</span>
    </>
  );

  if (external) {
    return (
      <a
        className={className}
        href={to}
        target="_blank"
        rel="noopener noreferrer"
      >
        {content}
      </a>
    );
  }

  return (
    <Link className={className} to={to}>
      {content}
    </Link>
  );
}

export function StatusBadge({ children }) {
  return (
    <span className="status-badge">
      <i aria-hidden="true" />
      {children}
    </span>
  );
}
