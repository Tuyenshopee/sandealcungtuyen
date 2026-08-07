import "./App.css";

import Header from "./components/Header";
import AnnouncementBar from "./components/AnnouncementBar";
import LinkGenerator from "./components/LinkGenerator";

function App() {
  return (
    <div className="app">

      <Header />

      <AnnouncementBar />

      <LinkGenerator />

    </div>
  );
}

export default App;