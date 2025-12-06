import { Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { FeaturesPage } from "./pages/FeaturesPage";
import { HowItWorksPage } from "./pages/HowItWorksPage";
import { ScreenersPage } from "./pages/ScreenersPage";
import { IpoPage } from "./pages/IpoPage";
import { TrustPage } from "./pages/TrustPage";
import { LearnPage } from "./pages/LearnPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/features" element={<FeaturesPage />} />
        <Route path="/how-it-works" element={<HowItWorksPage />} />
        <Route path="/screeners" element={<ScreenersPage />} />
        <Route path="/ipos" element={<IpoPage />} />
        <Route path="/trust-security" element={<TrustPage />} />
        <Route path="/learn" element={<LearnPage />} />
      </Routes>
    </Layout>
  );
}

export default App;


