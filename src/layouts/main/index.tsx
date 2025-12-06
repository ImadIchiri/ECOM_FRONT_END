import { Outlet } from "react-router";
import { Footer, Header, ShoppingCart } from "../../components";
import type { IcartProduct } from "../../utils/interfaces";

type MainLayoutParamsTypes = {
  cart: IcartProduct[];
  isCartOpen: boolean;
  setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  handleRemoveFromCart: ({ productId, productQuantity }: IcartProduct) => void;
};

const MainLayout = ({
  cart,
  isCartOpen,
  setIsCartOpen,
  handleRemoveFromCart,
}: MainLayoutParamsTypes) => {
  return (
    <section className="flex flex-col">
      <Header {...{ cart, setIsCartOpen }} />
      <ShoppingCart
        {...{ cart, isCartOpen, setIsCartOpen, handleRemoveFromCart }}
      />

      <main className="bg-white flex-1 flex min-h-screen">
        <Outlet />
      </main>

      <Footer />
    </section>
  );
};

export default MainLayout;
