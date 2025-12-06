import { ProductCard } from "../../components";
import type { IcartProduct, Iproduct } from "../../utils/interfaces";

type ProductsViewParamsTypes = {
  products: Iproduct[];
  handleAddToCart: (cartProduct: IcartProduct) => void;
};

const ProductsView = ({
  products,
  handleAddToCart,
}: ProductsViewParamsTypes) => {
  return (
    <section className="flex-1 py-8">
      <h3 className="text-center font-bold text-3xl">Products View</h3>

      <div className="container mx-auto p-4">
        {/* List Of Products */}
        <div className="products_list_container grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-4">
          {products.length ? (
            products.map((product) => (
              <ProductCard key={product.id} {...{ product, handleAddToCart }} />
            ))
          ) : (
            <h1>No Products To Show</h1>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProductsView;

/* 
  {
      id: 1,
      title: "Wireless Headphones #1",
      description: "High quality product with deep bass.",
      price: 199,
      quantity: 25,
      sku: "SKU-A1B2C3D4",
      image: "https://picsum.photos/seed/product1/400/400",
      category: {
        id: 1,
        title: "Electronics",
        description: "Phones, laptops, audio devices.",
        logo: "/img/electronics.png",
      },
    },
    {
      id: 2,
      title: "Smartwatch Pro #1",
      description: "A premium smartwatch with health tracking features.",
      price: 249,
      quantity: 40,
      sku: "SKU-E5F6G7H8",
      image: "https://picsum.photos/seed/product2/400/400",
      category: {
        id: 1,
        title: "Electronics",
        description: "Phones, laptops, audio devices.",
        logo: "/img/electronics.png",
      },
    },
    {
      id: 3,
      title: "Bluetooth Speaker Mini",
      description: "Portable speaker with excellent durability.",
      price: 89,
      quantity: 60,
      sku: "SKU-J1K2L3M4",
      image: "https://picsum.photos/seed/product3/400/400",
      category: {
        id: 1,
        title: "Electronics",
        description: "Phones, laptops, audio devices.",
        logo: "/img/electronics.png",
      },
    },
    {
      id: 4,
      title: "LED Desk Lamp",
      description: "Energy-efficient lamp with adjustable brightness.",
      price: 59,
      quantity: 35,
      sku: "SKU-N5O6P7Q8",
      image: "https://picsum.photos/seed/product4/400/400",
      category: {
        id: 2,
        title: "Home Decor",
        description: "Decorative and interior items.",
        logo: "/img/home.png",
      },
    },
    {
      id: 5,
      title: "Minimalist Wallet",
      description: "A slim premium leather wallet.",
      price: 39,
      quantity: 80,
      sku: "SKU-R1S2T3U4",
      image: "https://picsum.photos/seed/product5/400/400",
      category: {
        id: 3,
        title: "Fashion",
        description: "Clothes and accessories.",
        logo: "/img/fashion.png",
      },
    },
    {
      id: 6,
      title: "Running Shoes X",
      description: "Lightweight shoes with great cushioning.",
      price: 129,
      quantity: 55,
      sku: "SKU-V5W6X7Y8",
      image: "https://picsum.photos/seed/product6/400/400",
      category: {
        id: 4,
        title: "Sports",
        description: "Training and outdoor gear.",
        logo: "/img/sports.png",
      },
    },
    {
      id: 7,
      title: "Kids Puzzle Set",
      description: "Educational puzzle set for kids aged 5+.",
      price: 25,
      quantity: 90,
      sku: "SKU-Z1A2B3C4",
      image: "https://picsum.photos/seed/product7/400/400",
      category: {
        id: 5,
        title: "Toys",
        description: "Kids learning and fun toys.",
        logo: "/img/toys.png",
      },
    },
    {
      id: 8,
      title: "Gaming Mouse RGB",
      description: "Top-rated gaming mouse with precision sensor.",
      price: 79,
      quantity: 45,
      sku: "SKU-D5E6F7G8",
      image: "https://picsum.photos/seed/product8/400/400",
      category: {
        id: 1,
        title: "Electronics",
        description: "Phones, laptops, audio devices.",
        logo: "/img/electronics.png",
      },
    },
    {
      id: 9,
      title: "Portable Charger 20,000mAh",
      description: "Fast-charging power bank.",
      price: 49,
      quantity: 70,
      sku: "SKU-H1I2J3K4",
      image: "https://picsum.photos/seed/product9/400/400",
      category: {
        id: 1,
        title: "Electronics",
        description: "Phones, laptops, audio devices.",
        logo: "/img/electronics.png",
      },
    },
    {
      id: 10,
      title: "Decorative Vase Modern",
      description: "Premium ceramic vase for home decor.",
      price: 34,
      quantity: 30,
      sku: "SKU-L5M6N7O8",
      image: "https://picsum.photos/seed/product10/400/400",
      category: {
        id: 2,
        title: "Home Decor",
        description: "Decorative and interior items.",
        logo: "/img/home.png",
      },
    }
*/
