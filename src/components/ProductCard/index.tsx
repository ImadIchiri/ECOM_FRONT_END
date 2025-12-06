import { Link } from "react-router";
import type { IcartProduct, Iproduct } from "../../utils/interfaces";
import type { ReactNode } from "react";

type ProductCardParamsTypes = {
  product: Iproduct;
  handleAddToCart: (cartProduct: IcartProduct) => void;
};

const ProductCard = ({ product, handleAddToCart }: ProductCardParamsTypes) => {
  return (
    <div className="flex flex-col bg-gray-200 px-2 py-3 rounded-lg w-full">
      <div className="relative p-2 mb-2 bg-white rounded-lg max-h-80">
        <span className="absolute cursor-pointer bg-gray-900 text-white text-[14px] px-2 rounded-full -top-1.5 right-0 leading-[1.65] opacity-85">
          <Link to={`/categories/${product.category.id}`}>
            {product.category.title}
          </Link>
        </span>
        <img
          // src={product.image as string}
          src={`https://picsum.photos/seed/product${product.id}/400/400`}
          alt={`${product.sku}`}
          className="object-cover w-full h-full rounded-md group-hover:opacity-75"
        />
      </div>

      {/* Text */}
      <div className="text-center mt-auto mb-2 pt-2">
        <Link
          to={`/products/${product.id}`}
          className="block font-bold text-xl mb-2 hover:underline max-w-fit mx-auto"
        >
          <h3>{product.title}</h3>
        </Link>
        <p className="font-medium leading-5 min-h-10 max-w-fit mx-auto">
          {product.description}
        </p>
      </div>

      {/* Btns */}
      <div className="text-center flex justify-around items-center flex-wrap gap-2">
        <p className="text-2xl font-extrabold leading-tight text-gray-900">
          ${product.price as ReactNode}
        </p>
        <button
          onClick={() =>
            handleAddToCart({ productId: product.id, productQuantity: 1 })
          }
          type="button"
          className="inline-flex items-center rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700 focus:outline-none focus:ring-4 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800 cursor-pointer"
        >
          <svg
            className="-ms-2 me-2 h-5 w-5"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6"
            />
          </svg>
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
