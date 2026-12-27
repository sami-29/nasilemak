import { Hero } from "./Hero";
import { Kerak } from "./Kerak";
import { Menu } from "./Menu";
import { Sambal } from "./Sambal";
import { Film } from "./Film";
import { Outlets } from "./Outlets";
import { Catering } from "./Catering";
import { Footer } from "./Footer";
import { EggCursor } from "./EggCursor";
import { TrayProvider, TrayBar } from "./Tray";

export default function V2Page() {
  return (
    <TrayProvider>
      <a className="skip" href="#menu">Skip to the menu</a>
      <Hero />
      <main>
        <Kerak />
        <Menu />
        <TrayBar />
        <Sambal />
        <Film />
        <Outlets />
        <Catering />
      </main>
      <Footer />
      <EggCursor />
    </TrayProvider>
  );
}
