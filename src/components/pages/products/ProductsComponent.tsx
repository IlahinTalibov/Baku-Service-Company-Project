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
import EmptyData from "../../emptyData/emptyData";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

interface tabTypes {
  name: string;
  value: number;
}
export default function ProductsComponent() {
  const translations = useSelector(
    (state: RootState) => state.translations.data
  );
  const selectedLanguage = useSelector(
    (state: RootState) => state.language.selectedLanguage?.code
  );
  const [activeTab, setActiveTab] = useState(translations?.popular_tab);
  const [columns, setColumns] = useState<number>(3);
  const [productData, setProductData] = useState([]);
  const [colors, setColors] = useState([]);
  const [brands, setBrands] = useState([]);
  const [specs, setSpecs] = useState([]);
  const [subCategoris, setSubCategoris] = useState([]);
  const [categoryName, setCategoryName] = useState("");
  const [loading, setLoading] = useState(false);
  const [initialLoad, setInitialLoad] = useState(true);
  const [hasFilters, setHasFilters] = useState(false);
  const [price, setPrice] = useState({
    min: 0,
    max: 0,
  });
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    perPage: 20,
    totalItems: 0,
    prev_page_url: "",
    next_page_url: "",
    links: [] as [],
  });
  const { id } = useParams();

  const tabs = [
    { name: translations?.popular_tab, value: 1 },
    { name: translations?.discount_tab, value: 1 },
    { name: translations?.cheap_to_expensive, value: 0 },
    { name: translations?.expensive_to_cheap, value: 1 },
  ];

  const [filters, setFilters] = useState({
    category_id: Number(id),
    min_price: null as number | null,
    max_price: null as number | null,
    brand_id: null as number | null,
    color_id: null as number | null,
    specification: [] as Array<{ option_id: number[] }>,
    most_sells: 0,
    discount: 0,
    order: 0,
  });

  const handleTabClick = (tab: tabTypes) => {
    setActiveTab(tab.name);
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
    const updatedFilters = {
      ...filters,
      most_sells: 0,
      discount: 0,
      order: 0,
    };
    switch (tab.name) {
      case translations?.popular_tab:
        updatedFilters.most_sells = 1;
        break;
      case translations?.discount_tab:
        updatedFilters.discount = 1;
        break;
      case translations?.cheap_to_expensive:
        updatedFilters.order = 1;
        break;
      case translations?.expensive_to_cheap:
        updatedFilters.order = 2;
        break;
    }

    setFilters(updatedFilters);
  };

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
        setPrice({
          min: result?.price.min,
          max: result?.price.max,
        });
      } catch (error) {
        console.log("Error loading filter items", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, selectedLanguage]);

  useEffect(() => {
    try {
      const payload: any = {
        category_id: Number(id),
        page: pagination.currentPage,
        most_sells: filters.most_sells,
        discount: filters.discount,
        order: filters.order,
      };

      const appliedFilters = {
        min_price: filters.min_price !== null,
        max_price: filters.max_price !== null,
        brand_id: filters.brand_id !== null,
        color_id: filters.color_id !== null,
        specification: filters.specification.length > 0,
      };
      const hasActiveFilters = Object.values(appliedFilters).some(Boolean);
      setHasFilters(hasActiveFilters);

      // Add optional fields only if they have values
      if (filters.min_price !== null) payload.min_price = filters.min_price;
      if (filters.max_price !== null) payload.max_price = filters.max_price;
      if (filters.brand_id !== null) payload.brand_id = filters.brand_id;
      if (filters.color_id !== null) payload.color_id = filters.color_id;
      if (filters.specification.length > 0)
        payload.specification = filters.specification;

      HeaderProductCategories.getFilterData(payload).then((res) => {
        const result = res?.data?.data;
        setProductData(result?.data);
        setPagination({
          currentPage: result?.current_page,
          totalPages: result?.last_page,
          perPage: result?.per_page,
          totalItems: result?.total,
          next_page_url: result?.next_page_url,
          prev_page_url: result?.prev_page_url,
          links: result?.links,
        });

        if (initialLoad) {
          setInitialLoad(false);
        }
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      setInitialLoad(false);
    }
  }, [id, pagination.currentPage, filters, selectedLanguage]);

  const updateFilters = (newFilters: Partial<typeof filters>) => {
    setFilters((prev) => ({
      ...prev,
      ...newFilters,
      category_id: Number(id),
    }));
    setPagination((prev) => ({ ...prev, currentPage: 1 }));
  };

  const handlePageChange = (page: number) => {
    setPagination((prev) => ({ ...prev, currentPage: page }));
  };
  const showFullPageEmptyState =
    !initialLoad && productData.length === 0 && !hasFilters && !loading;

  const showInContentEmptyState =
    !initialLoad && productData.length === 0 && hasFilters && !loading;
  const renderCard = (item: any) => (
    <HomeProductCard
      productId={item.id}
      image={item.cover_image}
      title={item.name}
      price={item.price}
      discount_price={item.discount_price}
      discount={item.discount}
      buttonText={translations?.add_to_cart}
      customStyle={{ display: "block", width: "100%" }}
      discountPosition={columns == 3 ? "top" : "bottom"}
    />
  );

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <LoadingComponent
          baseColor="#e5e7eb"
          highlightColor="#f3f4f6"
          height={30}
          width={200}
        />
        <LoadingComponent count={2} />
      </div>
    );
  }
  return (
    <>
      {showFullPageEmptyState ? (
        <EmptyData title={translations?.no_products} />
      ) : (
        <div>
          <div className={style.products_page_header}>
            <p className={style.title}>{categoryName}</p>

            <div className={style.tabs_icons}>
              <div className={style.tab_buttons}>
                {tabs.map((tab, index) => (
                  <button
                    key={index}
                    onClick={() => handleTabClick(tab)}
                    className={`${style.tab_button} ${
                      activeTab === tab.name ? style.tab_button_active : ""
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>

              <div className={style.header_icons}>
                <button onClick={() => setColumns(2)}>
                  <img
                    src={columns === 2 ? selectedTwoItem : unselectedTwoItem}
                    alt=""
                  />
                </button>
                <button onClick={() => setColumns(3)}>
                  <img
                    src={columns === 3 ? selectedList : unselectedList}
                    alt=""
                  />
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
              min_price={price.min}
              max_price={price.max}
              colors={colors}
              brands={brands}
              subcategories={subCategoris}
              specs={specs}
              updateFilters={updateFilters}
              currentFilters={filters}
              products={productData}
            />
            {showInContentEmptyState ? (
              <div className={style.empty_state_container}>
                <EmptyData
                  title={translations?.no_products}
                  buttonText={translations?.clear_filters}
                  onButtonClick={() => {
                    setLoading(true);
                    setFilters({
                      category_id: Number(id),
                      min_price: null,
                      max_price: null,
                      brand_id: null,
                      color_id: null,
                      specification: [],
                      most_sells: 0,
                      discount: 0,
                      order: 0,
                    });
                    setTimeout(() => setLoading(false), 800);
                  }}
                />
              </div>
            ) : (
              <ProductsItemListForFilter
                data={productData}
                renderCard={renderCard}
                columns={columns}
                pagination={pagination}
                onPageChange={handlePageChange}
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}
