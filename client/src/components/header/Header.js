import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import "./Header.css";
import { SignoutUser } from "../../actions/UserAction";
import { useHistory } from "react-router";
import { searchProduct } from "../../actions/ProductAction";
import { Link } from "react-router-dom";
import {
  DownOutlined,
  ShoppingCartOutlined,
  SearchOutlined,
} from "@ant-design/icons";

function Header() {
  const dispatch = useDispatch();
  const history = useHistory();

  const [showAccount, setShowAccount] = useState(false);
  const [showAccount2, setShowAccount2] = useState(false);
  const [search, setSearch] = useState("");
  const cartItems = useSelector((state) => state.cart.cartItems);
  const amount = cartItems.reduce((a, b) => a + b.qty, 0);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [timeoutId, setTimeoutId] = useState(null); // Biến để lưu ID của timeout

  const userSignin = useSelector((state) => state.userSignin);
  const { userInfo } = userSignin;

  const handleSignout = () => {
    dispatch(SignoutUser());
  };

  const SearchProduct = async (e) => {
    e.preventDefault();
    await history.push("/search");
    dispatch(searchProduct(search));
    setSearch("");
  };

  const handleScroll = () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > lastScrollTop && currentScroll > 60) {
      // Nếu cuộn xuống
      setHeaderVisible(false);
    } else if (currentScroll < lastScrollTop) {
      // Nếu cuộn lên
      setHeaderVisible(true);
    }
    
    // Cập nhật lastScrollTop
    setLastScrollTop(currentScroll <= 0 ? 0 : currentScroll);

    // Nếu người dùng cuộn lên nhưng dừng lại lâu
    if (timeoutId) {
      clearTimeout(timeoutId); // Xóa timeout trước đó
    }
    
    setTimeoutId(setTimeout(() => {
      if (currentScroll > 60) {
        setHeaderVisible(false); // Ẩn header khi dừng cuộn
      }
    }, 3000)); // 3 giây
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timeoutId) {
        clearTimeout(timeoutId); // Dọn dẹp timeout khi component unmount
      }
    };
  }, [lastScrollTop, timeoutId]);

  return (
    <div
      className={`header ${headerVisible || hovering ? "visible" : "hidden"}`}
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <section id="menu">
        <div className="logo">
          <span>
            <Link to="/"> MOBI STORE </Link>
          </span>
        </div>
        <div className="search">
          <form onSubmit={SearchProduct}>
            <input
              type="text"
              name="search"
              placeholder="Tìm kiếm ..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <SearchOutlined onClick={SearchProduct} />
          </form>
        </div>
        <ul className="menu-list">
          <li className="active">
            <Link to="/"> Trang Chủ </Link>
          </li>
          <li>
            <Link to="/product"> Sản Phẩm </Link>
          </li>
          {userInfo ? (
            <li onClick={() => setShowAccount2(!showAccount2)}>
              <Link>
                {userInfo.name}
                <DownOutlined style={{ fontSize: "14px" }} />
              </Link>
              {showAccount2 && (
                <div className="menu-drop">
                  {userInfo.isAdmin ? <Link to="/admin">Quản lý</Link> : ""}
                  <Link to="/myOrder">Đơn hàng</Link>
                  <Link onClick={handleSignout}>Đăng xuất</Link>
                </div>
              )}
            </li>
          ) : (
            <li onClick={() => setShowAccount(!showAccount)}>
              <Link>
                Tài khoản
                <DownOutlined style={{ fontSize: "14px" }} />
              </Link>
              {showAccount && (
                <div className="menu-drop">
                  <Link to="register">Đăng kí</Link>
                  <Link to="login">Đăng nhập</Link>
                </div>
              )}
            </li>
          )}
          <li className="shop-cart">
            <Link to="/cart">
              <ShoppingCartOutlined style={{ fontSize: "30px" }} />
              <span className="count"> {amount} </span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default Header;
