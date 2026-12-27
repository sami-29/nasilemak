import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="foot">
      <p className="foot-big">Just eat lah!</p>
      <div className="foot-row">
        <Logo className="logo" />
        <nav aria-label="Footer">
          <a href="#menu">Menu</a><a href="#outlets">Outlets</a><a href="#catering">Catering</a>
          <a href="https://www.instagram.com/nasilemakshop.my/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.facebook.com/nasilemakshop.my" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://www.threads.com/@nasilemakshop.my" target="_blank" rel="noreferrer">Threads</a>
        </nav>
        <p>Open 10am to 10pm daily</p>
      </div>
    </footer>
  );
}
