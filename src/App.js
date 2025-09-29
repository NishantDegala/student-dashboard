import { useState } from "react";
import Header from "./Header";
import Main from "./Main";

function App() {
  const [action, setAction] = useState(null);

  return (
    <>
      <Header onSelect={setAction} />
      <Main action={action} />
    </>
  );
}
export default App;
