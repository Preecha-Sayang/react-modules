import "./App.css";
import { Header,MainContent, ProductSection, Footer, FAQ } from "./component/component.jsx";
import {Button} from "./component/button.jsx"




function App() {
  return (
    <div>
      <Header />
      <MainContent />
      <ProductSection />
      <FAQ />
      <Footer />
    </div>
  );
}

export default App;
