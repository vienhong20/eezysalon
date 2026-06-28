import { Routes, Route } from "react-router-dom";
import RootLayout from "./layouts/RootLayout";
import Home from "./pages/Home";
import PricingPage from "./pages/PricingPage";
import About from "./pages/About";
import ProductPage from "./pages/ProductPage";
import EezyMarketing from "./pages/EezyMarketing";
import NotFound from "./pages/NotFound";
import { products } from "./data/products";

export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/about" element={<About />} />

        {/* EezyMarketing has a bespoke page; the rest use the generic template */}
        <Route path="/eezymarketing" element={<EezyMarketing />} />
        {products
          .filter((p) => p.slug !== "eezymarketing")
          .map((p) => (
            <Route
              key={p.slug}
              path={p.href}
              element={<ProductPage slug={p.slug} />}
            />
          ))}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
