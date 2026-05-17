import Header from "./components/Header.jsx";
import Entry from "./components/Entry.jsx";
import data from "./data";

export default function App() {
  /**Checks for the duplicate entry with same ID */
  const uniqueData = data.filter(
    (item, index, self) => index === self.findIndex((t) => t.id === item.id),
  );
  /**Only original items with unique ID are rendered */
  const entryComponent = uniqueData.map((comp) => {
    return (
      <Entry
        key={comp.id}
        //Spread operator tells React to create own props from the comp array.
        {...comp}

        //Manually creating the props

        /**img={comp.img}
        title={comp.title}
        country={comp.country}
        map={comp.googleMapsLink}
        dates={comp.dates}
        text={comp.text}**/
      />
    );
  });
  return (
    <>
      <Header />
      {entryComponent}
    </>
  );
}
