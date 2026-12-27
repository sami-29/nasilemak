import { Table } from "./Table";
import { Menu } from "./Menu";
import { Outlets } from "./Outlets";
import { Catering } from "./Catering";
import { Footer } from "./Footer";

export default function V2Page() {
  return (
    <>
      <a className="skip" href="#menu">Skip to the menu</a>
      <main>
        <Table />
        <Menu />
        <Outlets />
        <Catering />
      </main>
      <Footer />
    </>
  );
}
