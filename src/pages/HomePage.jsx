import { Link } from "react-router";
import Hero from "../components/Hero";

const HomePage = () => {
  return (
    <div>
      <Link to="/blog/kdramalar-nedir-turleri-kliseleri-ve-daha-fazlasi">
        <Hero />
      </Link>
    </div>
  );
};

export default HomePage;
