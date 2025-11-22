import { RestaurantsList } from "../../features/restaurants-list";
import { Footer } from "../../widgets/footer";
import { Navbar } from "../../widgets/navbar";

function Home() {
    return ( <>
         <Navbar/>
      <RestaurantsList/>
      <Footer/>
    </> );
}

export default Home;