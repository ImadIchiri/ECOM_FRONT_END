import { useEffect, useState, type ReactNode } from "react";
import type { IcartProduct, Iproduct } from "../../utils/interfaces";
import { useParams } from "react-router";
import { axiosInstance } from "../../config/axios";

const ProductByIdView = ({
  handleAddToCart,
}: {
  handleAddToCart: (cartProduct: IcartProduct) => void;
}) => {
  const { productId } = useParams();
  const [product, setProduct] = useState<Iproduct | null>(null);

  useEffect(() => {
    const fetchProductById = async () => {
      try {
        const response = await axiosInstance.get(`/products/${productId}`);
        const { data }: { data: Iproduct | undefined } = response.data;

        setProduct(
          data
            ? {
                ...data,
                image: `https://picsum.photos/seed/product${productId}/400/400`,
              }
            : null
        );
      } catch (error: any) {
        if (error.message) {
          console.error(error.message);
        } else {
          console.error(error);
        }
      }
    };

    fetchProductById();
  }, [productId]);

  return (
    <section className="flex-1 py-8">
      {/* <h3 className="text-center font-bold text-3xl">Products View</h3> */}

      <div className="container mx-auto p-4">
        {!product ? (
          <div className="text-center">
            <h1>No Product With Id {productId}</h1>
          </div>
        ) : (
          <div className="products_list_container flex justify-center gap-4 flex-wrap">
            <div className="bg-gray-100 py-8 flex-1">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row -mx-4">
                  <div className="md:flex-1 px-4">
                    <div className="h-[460px] rounded-lg bg-gray-700 mb-4">
                      <img
                        className="w-full h-full object-cover"
                        src={product.image as string}
                        alt="Product Image"
                      />
                    </div>
                    <div className="flex -mx-2 mb-4">
                      <div className="w-1/2 px-2">
                        <button
                          onClick={() =>
                            handleAddToCart({
                              productId: product.id,
                              productQuantity: 1,
                            })
                          }
                          className="w-full bg-gray-900 text-white py-2 px-4 cursor-pointer rounded-full font-bold hover:bg-gray-800"
                        >
                          Add to Cart
                        </button>
                      </div>
                      <div className="w-1/2 px-2">
                        <button className="w-full bg-gray-700 text-white py-2 px-4 cursor-pointer rounded-full font-bold hover:bg-gray-600">
                          Add to Wishlist
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="md:flex-1 px-4">
                    <div className="w-fit ml-auto">
                      <span className="inline-block py-1 px-3 rounded-full bg-gray-900 text-white text-sm">
                        {product.category.title}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900">
                      {product.title}
                    </h2>
                    <p className="text-gray-600 text-sm mb-4">
                      {product.description}
                    </p>
                    <div className="flex mb-4 items-center">
                      <div className="mr-4">
                        <span className="font-bold text-gray-700">Price:</span>
                        <span className="text-gray-600">$29.99</span>
                      </div>
                      <div>
                        <span className="font-bold text-gray-700">
                          Availability:
                        </span>
                        <span className="p-1 rounded-lg bg-[#6366f1] text-white font-semibold inline-block mx-1">
                          {product.quantity as ReactNode}
                        </span>
                        <span className="text-gray-600">In Stock</span>
                      </div>
                    </div>
                    <div className="flex mb-4 items-center gap-2">
                      <span className="font-bold text-gray-700">SKU:</span>
                      <p className="text-gray-600 text-sm">{product.sku}</p>
                    </div>
                    <div>
                      <span className="font-bold text-gray-700">
                        Product Description:
                      </span>
                      <p className="text-gray-600 text-sm mt-2">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                        Sed sed ante justo. Integer euismod libero id mauris
                        malesuada tincidunt. Vivamus commodo nulla ut lorem
                        rhoncus aliquet. Duis dapibus augue vel ipsum pretium,
                        et venenatis sem blandit. Quisque ut erat vitae nisi
                        ultrices placerat non eget velit. Integer ornare mi sed
                        ipsum lacinia, non sagittis mauris blandit. Morbi
                        fermentum libero vel nisl suscipit, nec tincidunt mi
                        consectetur.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProductByIdView;
