import { RouteObject } from "react-router-dom";
import MainRoot from "../components/roots/main-root/MainRoot";
import Home from "../pages/home/Home";
import About from "../pages/about/About";
import Contact from "../pages/contact/Contact";
import Terms from "../pages/terms/Terms";
import ProductsPage from "../components/pages/products/ProductsPage";
import ProductDetail from "../components/product-detail/ProductDetail";
import BasketPage from "../components/basket/BasketPage";
import OrderHistory from "../components/pages/order-history/OrderHistory";
import ElectronicApplication from "../components/pages/electronic-application/ElectronicApplication";
import AccountInfoComponent from "../components/pages/account-info/AccountInfoComponent";
import Career from "../pages/career/Career";
import VacancyDetail from "../components/pages/vacancies/vacancyDetail/VacancyDetail";
import ServiceOrders from "../pages/serviceOrders/ServiceOrders";
import Campaigns from "../pages/campaigns/Campaigns";
import Campaign from "../pages/campaigns/Campagin";
import Blog from "../pages/blog/Blog";
import BlogDetail from "../pages/blogDetail/BlogDetail";
import VideoTutorials from "../pages/videoTutorials/VideoTutorials";
import ServiceSolutions from "../pages/serviceSolutions/ServiceSolutions";
import WarrantyTerms from "../pages/warrantyTerms/WarrantyTerms";
import Services from "../pages/services/Services";
import ItemRepair from "../pages/services/ItemRepair";
import Favorites from "../pages/favorites/Favorites";
import LoginScreen from "../pages/login/LoginScreen";
import VacancyApply from "../pages/vacancyAplly/VacancyApply";
import Exit from "../pages/exit/Exit";
import CompleteOrder from "../pages/completeOrder/CompleteOrder";
import OrderAccessoryHistory from "../components/pages/order-accessory-history/OrderAccessoryHistory";
import ErrorPage from "../pages/error/ErrorPageClient";
import News from "../pages/news/News";
import NewsDetail from "../pages/newsDetail/newsDetail";
import Repair from "../components/pages/Repair/Repair";
import Install from "../components/pages/Install/Install";
import PrivacyPolicy from "../pages/privacy-policy/PrivacyPolicy";

const ROUTES: RouteObject[] = [
  {
    path: "/",
    element: <MainRoot />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/terms",
        element: <Terms />,
      },
      {
        path: "/products/:id",
        element: <ProductsPage />,
      },
      {
        path: "/productDetail/:productId",
        element: <ProductDetail />,
      },
      {
        path: "/basket",
        element: <BasketPage />,
      },
      {
        path: "/orders",
        element: <OrderHistory />,
      },
      {
        path: "/accessoryOrders",
        element: <OrderAccessoryHistory />,
      },
      {
        path: "/applyService",
        element: <ElectronicApplication />,
      },
      {
        path: "/accountInfo",
        element: <AccountInfoComponent />,
      },
      {
        path: "/career",
        element: <Career />,
      },

      {
        path: "/career/detail/:id",
        element: <VacancyDetail />,
      },
      {
        path: "/serviceOrders",
        element: <ServiceOrders />,
      },
      {
        path: "/privacy-policy",
        element: <PrivacyPolicy />,
      },
      {
        path: "/campaigns/:id",
        element: <Campaigns />,
      },
      {
        path: "/campaigns",
        element: <Campaign />,
      },
      {
        path: "/blog",
        element: <Blog />,
      },
      {
        path: "/blogDetail/:id",
        element: <BlogDetail />,
      },
      {
        path: "/newsDetail/:id",
        element: <NewsDetail />,
      },
      {
        path: "/videoTutorials",
        element: <VideoTutorials />,
      },
      {
        path: "/serviceSolutions",
        element: <ServiceSolutions />,
      },
      {
        path: "/warrantyTerms",
        element: <WarrantyTerms />,
      },
      {
        path: "/services",
        element: <Services />,
      },
      {
        path: "/itemRepair/:id",
        element: <ItemRepair />,
      },
      {
        path: "/favourites",
        element: <Favorites />,
      },
      // {
      //   path: "/news",
      //   element: <News/>
      // },
      {
        path: "/repair",
        element: <Repair />,
      },
      {
        path: "/install",
        element: <Install />,
      },
    ],
  },
  {
    path: "/login",
    element: <LoginScreen />,
  },
  {
    path: "/career/apply/:id",
    element: <VacancyApply />,
  },
  {
    path: "/exit",
    element: <Exit />,
  },
  {
    path: "/completeOrder",
    element: <CompleteOrder />,
  },
  {
    path: "*",
    element: <ErrorPage />,
  },
  {
    path: "/not-found",
    element: <ErrorPage />,
  },
];

export default ROUTES;
