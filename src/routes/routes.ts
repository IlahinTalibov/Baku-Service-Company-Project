import { RouteObject } from "react-router-dom";
import Home from "../pages/home/Home";
import MainRoot from "../components/roots/main-root/MainRoot";
import About from "../pages/about/About";
import Contact from "../pages/contact/Contact";
import Terms from "../pages/terms/Terms";
import Products from "../pages/products/Products";
import ProductDetail from "../components/product-detail/ProductDetail";
import LoginScreen from "../pages/login/LoginScreen";
import BasketPage from "../components/basket/BasketPage";
import OrderHistory from "../components/pages/order-history/OrderHistory";
import ElectronicApplication from "../components/pages/electronic-application/ElectronicApplication";
import AccountInfoComponent from "../components/pages/account-info/AccountInfoComponent";
import VacancyDetail from "../components/pages/vacancies/vacancyDetail/VacancyDetail";
import VacancyApply from "../pages/vacancyAplly/VacancyApply";
import Career from "../pages/career/Career";
import ServiceOrders from "../pages/serviceOrders/ServiceOrders";
import Campaigns from "../pages/campaigns/Campaigns";
import Blog from "../pages/blog/Blog";
import VideoTutorials from "../pages/videoTutorials/VideoTutorials";
import ServiceSolutions from "../pages/serviceSolutions/ServiceSolutions";
import WarrantyTerms from "../pages/warrantyTerms/WarrantyTerms";
import CancelOrder from "../pages/cancelOrder/CancelOrder";
import Exit from "../pages/exit/Exit";
import CompleteOrder from "../pages/completeOrder/CompleteOrder";
import Services from "../pages/services/Services";
import ItemRepair from "../pages/services/ItemRepair";
import ProductsPage from "../components/pages/products/ProductsPage";
import Favorites from "../pages/favorites/Favorites";
import BlogDetail from "../pages/blogDetail/BlogDetail";
import HomeProductCard from "../components/product-card-home/HomeProductCard";
import Campaign from "../pages/campaigns/Campagin";

const ROUTES: RouteObject[] = [
  {
    path: "/",
    element: MainRoot(),
    children: [
      {
        path: "",
        element: Home(),
      },
      {
        path: "/about",
        element: About(),
      },
      {
        path: "/contact",
        element: Contact(),
      },
      {
        path: "/terms",
        element: Terms(),
      },
      {
        path: "/products",
        element: ProductsPage(),
      },
      {
        path: "/productDetail/:productId",
        element: ProductDetail(),
      },
      {
        path: "/basket",
        element: BasketPage(),
      },
      {
        path: "/orders",
        element: OrderHistory(),
      },
      {
        path: "/applyService",
        element: ElectronicApplication(),
      },
      {
        path: "/accountInfo",
        element: AccountInfoComponent(),
      },
      {
        path: "/career",
        element: Career(),
      },

      {
        path: "/career/detail/:id",
        element: VacancyDetail(),
      },
      {
        path: "/serviceOrders",
        element: ServiceOrders(),
      },
      {
        path: "/campaigns/:id",
        element: Campaigns(),
      },
      {
        path: "/campaigns",
        element: Campaign(),
      },
      {
        path: "/blog",
        element: Blog(),
      },
      {
        path: "/blogDetail/:id",
        element: BlogDetail(),
      },
      {
        path: "/videoTutorials",
        element: VideoTutorials(),
      },
      {
        path: "/serviceSolutions",
        element: ServiceSolutions(),
      },
      {
        path: "/warrantyTerms",
        element: WarrantyTerms(),
      },
      {
        path: "/services",
        element: Services(),
      },
      {
        path: "/itemRepair/:id",
        element: ItemRepair(),
      },
      {
        path: "/favourites",
        element: Favorites(),
      },
    ],
  },
  {
    path: "/login",
    element: LoginScreen(),
  },
  {
    path: "/career/apply/:id",
    element: VacancyApply(),
  },
  {
    path: "/cancelOrder",
    element: CancelOrder(),
  },
  {
    path: "/exit",
    element: Exit(),
  },
  {
    path: "/completeOrder",
    element: CompleteOrder(),
  },
];

export default ROUTES;
