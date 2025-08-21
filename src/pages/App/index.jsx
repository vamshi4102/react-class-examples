import ChapterFour from "../classes/chpater4-2";
import ChapterFourThree from "../classes/chapter4-3";
import Chapter432 from "../classes/chapter432";
import UseStateChapter from "../classes/chapter4-4";
import ChapterFiveOne from "../classes/chapter5-1";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AboutUs from "./aboutus";
import ContactUs from "./contactus";
import Profile from "./profile";
import Search from "./search";
import Home from "./home";
import { AuthProvider } from "../../context/authProvider";
import HooksPage from "./hooksPage";
import CustomHooks from "./customHooks/";
import ReduxExample from "./redux-example";
import { Provider } from "react-redux";
import { store } from "../../redux/store";
import Api from "./api";
function App() {
  return (
    <Provider store={store} >
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hooks" element={<HooksPage />} />
          <Route path="/api" element={<Api />} />
          <Route path="/redux" element={<ReduxExample />} />
          <Route path="/custom-hook" element={<CustomHooks />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/search" element={<Search />} />
          <Route path="/chapter-five" element={<ChapterFiveOne />} />
          <Route path="/profile/:userId" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
    </Provider>
  );
}

export default App;
