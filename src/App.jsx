import "./App.css";

import Header from "./components/Header";
import AnnouncementBar from "./components/AnnouncementBar";
import LinkGenerator from "./components/LinkGenerator";
import NoticeCard from "./components/NoticeCard";
import CommunityCard from "./components/CommunityCard";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="app">

      <Header />

      <AnnouncementBar />

      <LinkGenerator />
<NoticeCard />
<CommunityCard />
<Footer />
    </div>
  );
}

export default App;