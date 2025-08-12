import React, { useEffect, useState } from 'react';
import './Order.css'
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from "react-hook-form";
import {
  GetAllDistrict,
  GetAllProvince,
  GetAllWard,
  OrderInfo,
} from "../../actions/OrderAction";
import { useHistory } from "react-router-dom";
import Payment from "./Payment";

function Order(props) {

  const dispatch = useDispatch();
  const { register, handleSubmit } = useForm();

  const allProvince = useSelector((state) => state.address.province);
  const allDistrict = useSelector((state) => state.address.district);
  const allWard = useSelector((state) => state.address.ward);
  console.log('all ward', allWard)

  const [listProvince, setListProvince] = useState(false);
  const [listDistrict, setListDistrict] = useState(false);
  const [listWard, setListWard] = useState(false);

  const [chooseProvince, setChooseProvince] = useState({name: "Chọn Tỉnh/Thành phố", code: null});
  const [chooseDistrict, setChooseDistrict] = useState({name: "Chọn Quận/Huyện", code: null});
  const [chooseWard, setChooseWard] = useState({name: "Chọn Phường/Xã", code: null});


  const handleListProvince = (e) => {
    e.preventDefault();
    setListProvince(!listProvince);
  };
  const handleListDistrict = (e) => {
    e.preventDefault();
    setListDistrict(!listDistrict);
  };
  const handleListWard = (e) => {
    e.preventDefault();
    setListWard(!listWard);
  };

  const cartItems = useSelector((state) => state.cart.cartItems);
  console.log(cartItems);
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.qty * item.salePrice,
    0
  );
  const userInfo = useSelector((state) => state.userSignin.userInfo);

  const onSubmit = async (data) => {
    if (!chooseProvince.code || !chooseDistrict.code || !chooseWard.code) {
      alert("Vui lòng chọn đầy đủ địa chỉ");
      return;
    }
    
    if (!data) {
      alert("Bạn hãy nhập đầy đủ thông tin");
      return;
    }

    const Order = {
      orderItems: [...cartItems],
      shippingAddress: {
        ...data,
        province: chooseProvince.name,
        district: chooseDistrict.name,
        ward: chooseWard.name,
        province_code: chooseProvince.code,
        district_code: chooseDistrict.code,
        ward_code: chooseWard.code
      },
      totalPrice: totalPrice,
      name: userInfo.name,
      user: userInfo,
    };

    await dispatch(OrderInfo(Order));
  };

  useEffect(() => {
    dispatch(GetAllProvince());
  }, []);

  useEffect(() => {
    dispatch(GetAllDistrict(202));
  }, []);

  const handleSelectProvince = (name, code) => {
    setChooseProvince({name, code});
    setListProvince(false);
    setChooseDistrict({name: "Chọn Quận/Huyện", code: null});
    setChooseWard({name: "Chọn Phường/Xã", code: null});
    dispatch(GetAllDistrict(code));
  };

  const handleSelectDistrict = (name, code) => {
    setChooseDistrict({name, code});
    setListDistrict(false);
    setChooseWard({name: "Chọn Phường/Xã", code: null});
    dispatch(GetAllWard(code));
  };

  const handleSelectWard = (name, code) => {
    setChooseWard({name, code});
    setListWard(false);
  };

  return (
    <section id="order">
      <div className="order-content">
        <form className="order-page" onSubmit={handleSubmit(onSubmit)}>
          <div className="customer">
            <h4>THÔNG TIN KHÁCH HÀNG </h4>
            <div className="form-customer">
              <input
                placeholder="Họ và tên"
                {...register("name")}
                required
              ></input>
              <input
                placeholder="Số điện thoại"
                {...register("phone")}
                required
              ></input>
            </div>
          </div>

          <div className="address">
            <h4>CHỌN ĐỊA CHỈ</h4>
            <div className="address-form">
              <div className="province">
                <button className="" onClick={(e) => handleListProvince(e)}>
                  {chooseProvince.name}
                </button>
                {listProvince && (
                  <div className="select">
                    <div className="select-list">
                      <aside>
                        {allProvince && allProvince.map((item) => (
                          <span
                            key={item.code}
                            onClick={() => handleSelectProvince(item.name, item.code)}
                          >
                            {item.name}
                          </span>
                        ))}
                      </aside>
                    </div>
                  </div>
                )}
              </div>
              <div className="province">
                <button 
                  className="" 
                  onClick={(e) => handleListDistrict(e)}
                  disabled={!chooseProvince.code}
                >
                  {chooseDistrict.name}
                </button>
                {listDistrict && (
                  <div className="select">
                    <div className="select-list">
                      <aside>
                        {allDistrict && allDistrict.map((item) => (
                          <span
                            key={item.code}
                            onClick={() => handleSelectDistrict(item.name, item.code)}
                          >
                            {item.name}
                          </span>
                        ))}
                      </aside>
                    </div>
                  </div>
                )}
              </div>
              <div className="province">
                <button 
                  className="" 
                  onClick={(e) => handleListWard(e)}
                  disabled={!chooseDistrict.code}
                >
                  {chooseWard.name}
                </button>
                {listWard && (
                  <div className="select">
                    <div className="select-list">
                      <aside>
                        {allWard && allWard.map((item) => (
                          <span
                            key={item.code}
                            onClick={() => handleSelectWard(item.name, item.code)}
                          >
                            {item.name}
                          </span>
                        ))}
                      </aside>
                    </div>
                  </div>
                )}
              </div>
              <div className="province">
                <input
                  placeholder="Số nhà, đường ..."
                  {...register("more")}
                  required
                ></input>
              </div>
            </div>
          </div>
          <Payment></Payment>
        </form>
      </div>
    </section>
  );
}

export default Order;