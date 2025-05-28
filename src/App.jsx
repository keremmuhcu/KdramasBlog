import Header from "./components/Header";
import Hero from "./components/Hero";

const App = () => {
  return (
    <div className="bg-primary h-screen">
      {/* HEADER */}
      <Header />

      {/* CONTENT */}
      <div className="mx-4 sm:mx-8 md:mx-24 lg:mx-64">
        <Hero/>
      </div>
    </div>
  );
};

export default App;
