import { Logo } from "./Logo";

const SOCIAL = [
  ["Instagram", "https://www.instagram.com/nasilemakshop.my/"],
  ["Facebook", "https://www.facebook.com/nasilemakshop.my"],
  ["Threads", "https://www.threads.com/@nasilemakshop.my"],
];

export function Footer() {
  return (
    <footer className="foot curve">
      <p className="shout">just eat lah!</p>
      <div className="base">
        <Logo />
        <nav aria-label="Footer">
          <a href="#menu">Menu</a>
          <a href="#outlets">Outlets</a>
          <a href="#catering">Catering</a>
          {SOCIAL.map(([name, url]) => <a key={name} href={url} target="_blank" rel="noreferrer">{name}</a>)}
        </nav>
      </div>
    </footer>
  );
}
