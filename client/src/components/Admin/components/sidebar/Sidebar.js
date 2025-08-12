import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetAllOrderPendding } from "../../../../actions/OrderAction";
import { Link, useLocation } from "react-router-dom";
import "./Sidebar.css";
import {
  AppstoreOutlined,
  UsergroupAddOutlined,
  ShopOutlined,
  OrderedListOutlined,
  WechatOutlined,
  HomeOutlined,
} from "@ant-design/icons";

function Sidebar(props) {
  const dispatch = useDispatch();
  const location = useLocation();
  const { orderPendding } = useSelector((state) => state.allOrder);
  let totalNewOrder;

  if (orderPendding) {
    totalNewOrder = orderPendding.length;
  }

  useEffect(() => {
    const getNewOrder = () => {
      dispatch(GetAllOrderPendding());
    };
    getNewOrder();
  }, [dispatch]);

  return (
    <div className="sidebar">
      <div className="sidebar-top">
        <img src="https://www.mobiri.hr/wp-content/uploads/2022/11/logo_black.svg" alt="logo"></img>
      </div>
      <div className="sidebar-list">
        <Link to="/admin" className="sidebar-list-item">
          <span>
            <AppstoreOutlined />
          </span>
          <p>Bảng điều khiển</p>
        </Link>
        <Link to="/admin/customer" className="sidebar-list-item">
          <span>
            <UsergroupAddOutlined />
          </span>
          <p>Quản lý người dùng</p>
        </Link>
        <Link to="/admin/product" className="sidebar-list-item">
          <span>
            <ShopOutlined />
          </span>
          <p>Quản lý sản phẩm</p>
        </Link>
        <Link to="/admin/order" className="sidebar-list-item">
          <span>
            <OrderedListOutlined />
          </span>
          <p>
            Quản lý đơn hàng
            <div className="admin-order-new">{totalNewOrder}</div>
          </p>
        </Link>
        <Link to="/admin/chat" className={location.pathname === "/admin/chat" ? "sidebar-list-item active" : "sidebar-list-item"}>
          <span>
            <WechatOutlined />
          </span>
          <p>Chat</p>
        </Link>
        {/* Nút quay về trang chủ */}
        <a href="/" className="sidebar-list-item"><span>
            <HomeOutlined />
          </span>
          <p>Quay về trang chủ</p></a>
      </div>
    </div>
  );
}

export default Sidebar;
