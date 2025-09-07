import Cms from "./Pages/Cms/Cms";
import ContactUS from "./Pages/ContactUS/ContactUS";
import Home from "./Pages/Home/Home";
import Login from "./Pages/Login/Login";
import SignUp from "./Pages/SignUp/SignUp";
import UserPanel from "./Pages/UserPanel/UserPanel";
import PanelAdminLogin from "./Pages/panelAdminLogin/panelAdminLogin";
import MessagesCMS from "./Pages/MessagesCMS/MessagesCMS";
import ChartCms from "./Pages/ChartCms/ChartCms"
import UsersCms from "./Pages/Users/UsersCms"
import ProductsCms from "./Pages/ProductsCms/ProductsCms"
import UserAccount from './Pages/UserAccount/UserAccount'
import UserCart from "./Pages/UserCart/UserCart"
import ProductInfo from "./Pages/ProductInfo/ProductInfo";
import Page404 from "./Pages/Page404/Page404";

const routes = [
  {
    path: "/cms",
    element: <Cms />,
    children: [
      { path: "messages", element: <MessagesCMS /> },
      { path: "chart", element: <ChartCms /> },
      { path: "users", element: <UsersCms /> },
      { path: "products", element: <ProductsCms /> },
    ],
  },
  { path: "/contactUS", element: <ContactUS /> },
  { path: "/", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/signUp", element: <SignUp /> },
  {
    path: "/userPanel",
    element: <UserPanel />,
    children: [
      { path: "account", element: <UserAccount /> },
      { path: "cart", element: <UserCart /> },
    ]
  },
  { path: "/pAdmin-Login", element: <PanelAdminLogin /> },
  { path: "/product-info/*", element: <ProductInfo /> },
  { path: "*", element: <Page404 /> }
];

export default routes;
