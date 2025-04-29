import React, { useEffect, useState } from "react";
import style from "../products/products.module.scss";
import ProductsFilter from "./ProductsFilter";
import selectedList from "../../../assets/images/pages/products/listselected.svg";
import unselectedList from "../../../assets/images/pages/products/listunselected.svg";
import selectedTwoItem from "../../../assets/images/pages/products/twoitemselected.svg";
import unselectedTwoItem from "../../../assets/images/pages/products/twoitemunselected.svg";
import HomeProductCard from "../../product-card-home/HomeProductCard";
import HeaderProductCategories from "../../../layouts/Header/headerServices/HeaderServices";
import { useParams } from "react-router-dom";
import LoadingComponent from "../../LodingComponent/LoadingComponent";
import ProductsItemListForFilter from "./ProductsItemListForFilter";

const tabs = ["Popular", "Endirimli", "Ucuzdan bahaya", "Bahadan ucuza"];

export default function ProductsComponent() {
  const [activeTab, setActiveTab] = useState("Popular");
  const [columns, setColumns] = useState<number>(3);
  const [productData, setProductData] = useState([]);
  const [colors, setColors] = useState([]);
  const [brands, setBrands] = useState([]);
  const [specs, setSpecs] = useState([]);
  const [subCategoris, setSubCategoris] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    perPage: 20,
    totalItems: 0,
    prev_page_url: "",
    next_page_url: "",
    links: [] as [],
  });

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setPagination((prev) => ({ ...prev, currentPage: 1 })); 
  };


  const { id } = useParams();
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await HeaderProductCategories.getFilterItems(Number(id));
        const result = res?.data?.data;
        setCategoryName(result?.category_name);
        setSubCategoris(result?.subcategories);
        setColors(result?.colors);
        setBrands(result?.brands);
        setSpecs(result?.resultSpecs);
      } catch (error) {
        console.log("Error loading filter items", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  useEffect(() => {
    try {
      const payload = {
        category_id: id,
        page: pagination.currentPage,
      };
      HeaderProductCategories.getFilterData(payload).then((res) => {
        const result = res?.data?.data;
        setProductData(result?.data);
        console.log(result);

        setPagination({
          currentPage: result?.current_page,
          totalPages: result?.last_page,
          perPage: result?.per_page,
          totalItems: result?.total,
          next_page_url: result?.next_page_url,
          prev_page_url: result?.prev_page_url,
          links: result?.links,
        });
      });
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }, [id, pagination.currentPage]);

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };

  const renderCard = (item: any) => (
    <HomeProductCard
      productId={item.id}
      image={item.cover_image}
      title={item.name}
      price={item.price}
      discount_price={item.discount_price}
      discount={item.discount}
      buttonText={item.buttonText}
      onButtonClick={() => {}}
      customStyle={{ display: "block", width: "100%" }}
      discountPosition={columns == 3 ? "top" : "bottom"}
    />
  );

  if (loading) {
    return <LoadingComponent bgColor="#fff" />;
  }
  return (
    <div>
      <div className={style.products_page_header}>
        <p className={style.title}>{categoryName}</p>

        <div className={style.tabs_icons}>
          <div className={style.tab_buttons}>
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabClick(tab)}
                className={`${style.tab_button} ${
                  activeTab === tab ? style.tab_button_active : ""
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className={style.header_icons}>
            <button onClick={() => setColumns(2)}>
              <img
                src={columns == 2 ? selectedTwoItem : unselectedTwoItem}
                alt=""
              />
            </button>
            <button onClick={() => setColumns(3)}>
              <img src={columns == 3 ? selectedList : unselectedList} alt="" />
            </button>
          </div>
        </div>
      </div>

      {/* <div className={style.tags_container}>
        {colors.map((color: any, index) => (
          <div className={style.tag} key={index}>
            <span>{color.color_name}</span>
            <button className="close-button" onClick={() => removeTag(index)}>
              ✕
            </button>
          </div>
        ))}
      </div> */}

      <div className={style.filter_products}>
        <ProductsFilter
          colors={colors}
          brands={brands}
          subcategories={subCategoris}
          specs={specs}
        />

        <ProductsItemListForFilter
          data={productData}
          renderCard={renderCard}
          columns={columns}
          pagination={pagination}
          onPageChange={handlePageChange}
        />
      </div>
    </div>
  );
}
