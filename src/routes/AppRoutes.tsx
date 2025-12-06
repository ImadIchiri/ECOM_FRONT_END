import { Route, Routes } from "react-router";
import { CategoriesLayout, DashboardLayout, MainLayout } from "../layouts";
import {
  CartView,
  CreateProductDashboardView,
  MainView,
  NotFound,
  ProductByIdDashboardView,
  ProductByIdView,
  ProductsDashboardView,
  ProductsView,
  ThankYouView,
  UpdateProductDashboardView,
} from "../views";
import { useEffect, useState } from "react";
import type { IcartProduct, Iproduct } from "../utils/interfaces";
import { axiosInstance } from "../config/axios";

const AppRoutes = () => {
  const [products, setProducts] = useState<Iproduct[]>([]);

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [cart, setCart] = useState<IcartProduct[]>(
    JSON.parse(localStorage.getItem("cart") || "[]")
  );

  const handleAddToCart = ({
    productId,
    productQuantity = 1,
  }: IcartProduct) => {
    // Check If Product Already Exists On The Cart
    const productExists = cart.find((item) => item.productId === productId);

    const newCartProduct = {
      productId,
      productQuantity: productExists
        ? Number(productExists.productQuantity) + Number(productQuantity)
        : productQuantity,
    };

    // This Will Help Save The Same Order Of Products On The List
    productExists
      ? setCart((prev) => [
          ...prev.map((item) =>
            item.productId !== productId ? item : { ...newCartProduct }
          ),
        ])
      : setCart((prev) => [...prev, { ...newCartProduct }]);
  };

  // (productQuantity = null) means 'Product' Will Be Removed From The 'Cart'
  const handleRemoveFromCart = ({
    productId,
    productQuantity,
  }: IcartProduct) => {
    const productObject = cart.find((item) => item.productId === productId);

    if (!productObject) return;

    // Remove Product From Cart If productQuantity is undefined
    if (!productQuantity) {
      setCart((prev) => [
        ...prev.filter((item) => item.productId !== productId),
      ]);
    }

    // Reduce Quantity
    if (productQuantity && productObject.productQuantity) {
      productObject.productQuantity =
        productObject.productQuantity - productQuantity;

      // Set Cart To New Elements
      productObject.productQuantity > 0
        ? setCart((prev) => [
            ...prev.map((item) =>
              item.productId !== productId ? item : { ...productObject }
            ),
          ])
        : setCart((prev) => [
            ...prev.filter((item) => item.productId !== productId),
          ]);
    }
  };

  const handleRestoreCart = () => {
    setCart([]);
  };

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleFetchingProducts = async () => {
      try {
        const response = await axiosInstance.get("/products");
        const { data }: { data: Iproduct[] } = response.data;
        setProducts(data);
      } catch (error: any) {
        if (error?.mesage) {
          console.error(error.mesage);
        } else {
          console.error(`Error while fetching products: ${error}`);
        }
      }
    };
    // Call Fetch Products Method
    handleFetchingProducts();
  }, []);
  return (
    <Routes>
      {/* Index */}
      <Route
        path="/"
        element={
          <MainLayout
            {...{ cart, isCartOpen, setIsCartOpen, handleRemoveFromCart }}
          />
        }
      >
        <Route index element={<MainView />} />

        {/* Products Routes - Product Layout */}
        <Route path="products">
          {/* All Products */}
          <Route
            index
            element={<ProductsView {...{ products, handleAddToCart }} />}
          />
          {/* Product By Id */}
          <Route
            path=":productId"
            element={<ProductByIdView {...{ handleAddToCart }} />}
          />
        </Route>

        <Route
          path="cart"
          element={
            <CartView
              {...{
                cart,
                handleAddToCart,
                handleRemoveFromCart,
                handleRestoreCart,
              }}
            />
          }
        />

        {/* Categories - Category Layout */}
        <Route path="categories" element={<CategoriesLayout />}>
          {/* All Categories */}
          <Route index element={<h1>All Categories</h1>} />
          {/* Category By Id - Contains btn which redirects to: `/products?category=categoryName` */}
          <Route path=":categoryId" element={<h1>Category By Id</h1>} />
        </Route>

        {/* Thank You Page */}
        <Route path="/orders/thank-you" element={<ThankYouView />} />
      </Route>

      {/* Dashboard Routes */}
      <Route path="dashboard" element={<DashboardLayout />}>
        <Route
          index
          element={
            <div>
              <h1>/dashboard</h1>
            </div>
          }
        />

        {/* Products */}
        <Route path="products">
          {/* All Products */}
          <Route index element={<ProductsDashboardView />} />
          {/* Product By Id */}
          <Route path=":productId" element={<ProductByIdDashboardView />} />
          {/* Create Product */}
          <Route
            path=":productId/create"
            element={<CreateProductDashboardView />}
          />
          {/* Update Product */}
          <Route
            path=":productId/update"
            element={<UpdateProductDashboardView />}
          />
        </Route>

        {/* Categories */}
        <Route path="categories">
          {/* All Products */}
          <Route
            index
            element={
              <div>
                <h1>/dashboard/categories</h1>
              </div>
            }
          />
          {/* Category By Id */}
          <Route
            path=":categoryId"
            element={
              <div>
                <h1>/dashboard/categories/:categoryId</h1>
              </div>
            }
          />
          {/* Create Category */}
          <Route
            path=":categoryId/create"
            element={
              <div>
                <h1>/dashboard/categories/:categoryId/create</h1>
              </div>
            }
          />
          {/* Update category */}
          <Route
            path=":categoryId/update"
            element={
              <div>
                <h1>/dashboard/categories/:categoryId/update</h1>
              </div>
            }
          />
        </Route>

        {/* Orders */}
        <Route path="orders">
          {/* All Orders */}
          <Route
            index
            element={
              <div>
                <h1>/dashboard/orders</h1>
              </div>
            }
          />
          {/* Order By Id */}
          <Route
            path=":orderId"
            element={
              <div>
                <h1>/orders/:orderId</h1>
              </div>
            }
          />
          {/* Update Order */}
          <Route
            path=":orderId/update"
            element={
              <div>
                <h1>/orders/:orderId</h1>
              </div>
            }
          />
        </Route>
      </Route>

      {/* 404 View */}
      <Route
        path="*"
        element={
          <MainLayout
            {...{ cart, isCartOpen, setIsCartOpen, handleRemoveFromCart }}
          />
        }
      >
        <Route index element={<NotFound />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
