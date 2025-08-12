import axios from "axios";
let config = {
  headers: {
    "Content-Type": "application/json",
    'Token': process.env.GHN_TOKEN,
  },
};

export const createOrder = (order) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    console.log(order);
    const { data } = await axios.post(
      `${process.env.REACT_APP_BASE_URL_API}/order/create`,
      order,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
    dispatch({ type: "ORDER_CREATE-SUCCESS", payload: data });
    dispatch({ type: "CART_EMTY" });
    localStorage.removeItem("cartItems");
  } catch (error) {
    console.log(error);
  }
};

export const updateOrder = (orderId, order) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();

    const { data } = await axios.post(
      `${process.env.REACT_APP_BASE_URL_API}/order/update/${orderId}`,
      order,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
    dispatch({ type: "ORDER_UPDATE-SUCCESS", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const cancelOrder = (orderId) => async (dispatch, getState) => {
  try {
    const { data } = await axios.post(
      `${process.env.REACT_APP_BASE_URL_API}/order/cancel/${orderId}`,
    );
    dispatch({ type: "CANCEL_ORDER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const getAllOrder = () => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/order/`, {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });
    dispatch({ type: "GET_ALL_ORDER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const RemoveAllOrder = () => async (dispatch, getState) => {
  dispatch({ type: "REMOVE_ALL_ORDER" });
};

// export const GetAllOrderPaypal = () => async (dispatch, getState) => {
//   try {
//     const {
//       userSignin: { userInfo },
//     } = getState();
//     const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/order/orderPaypal`, {
//       headers: {
//         Authorization: `Bearer ${userInfo.token}`,
//       },
//     });
//     dispatch({ type: "GET_ALL_ORDER_PAYPAL", payload: data });
//   } catch (error) {
//     console.log(error);
//   }
// };

export const GetAllOrderPendding = () => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(
      `${process.env.REACT_APP_BASE_URL_API}/order/orderPendding`,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
    dispatch({ type: "GET_ALL_ORDER_PENDDING", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const GetAllOrderShipping = () => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(
      `${process.env.REACT_APP_BASE_URL_API}/order/orderShipping`,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
    dispatch({ type: "GET_ALL_ORDER_SHIPPING", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const GetAllOrderPaid = () => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/order/orderPaid`, {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });
    dispatch({ type: "GET_ALL_ORDER_PAID", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const deleteOrder = (orderId) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    console.log("callapi delete");
    const { data } = await axios.delete(
      `${process.env.REACT_APP_BASE_URL_API}/order/delete/${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
    dispatch({ type: "DELETE_ORDER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const ShippingOrder = (orderId) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();

    const { data } = await axios.put(
      `${process.env.REACT_APP_BASE_URL_API}/order/shipping/${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
    dispatch({ type: "SHIPPING_ORDER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const PaidOrder = (orderId) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();

    const { data } = await axios.put(
      `${process.env.REACT_APP_BASE_URL_API}/order/paid/${orderId}`,
      {
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      }
    );
    dispatch({ type: "PAID_ORDER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const GetAllProvince = () => async (dispatch) => {
  try {
    const { data } = await axios.get('https://provinces.open-api.vn/api/p/');
    dispatch({ type: 'GET_ALL_PROVINCE', payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const GetAllDistrict = (province_code) => async (dispatch) => {
  try {
    const { data } = await axios.get(`https://provinces.open-api.vn/api/p/${province_code}?depth=2`);
    dispatch({ type: 'GET_ALL_DISTRICT', payload: data.districts });
  } catch (error) {
    console.log(error);
  }
};

export const GetAllWard = (district_code) => async (dispatch) => {
  try {
    const { data } = await axios.get(`https://provinces.open-api.vn/api/d/${district_code}?depth=2`);
    dispatch({ type: 'GET_ALL_WARD', payload: data.wards });
  } catch (error) {
    console.log(error);
  }
};

//-----------------------  user

export const getOrderByUser = (idUser) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/order/${idUser}`, {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });
    dispatch({ type: "GET_ORDER_BY_USER", payload: data });
  } catch (error) {
    console.log(error);
  }
};



export const getOrderPenddingByUser = (idUser) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/order/orderPendding/${idUser}`, {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });
    dispatch({ type: "GET_ORDER_PENDDING_BY_USER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const getOrderShippingByUser = (idUser) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/order/orderShipping/${idUser}`, {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });
    dispatch({ type: "GET_ORDER_SHIPPING_BY_USER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const getOrderPaidByUser = (idUser) => async (dispatch, getState) => {
  try {
    const {
      userSignin: { userInfo },
    } = getState();
    const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/order/orderPaid/${idUser}`, {
      headers: {
        Authorization: `Bearer ${userInfo.token}`,
      },
    });
    dispatch({ type: "GET_ORDER_PAID_BY_USER", payload: data });
  } catch (error) {
    console.log(error);
  }
};

export const payOrder = (order, paymentResult) => async (dispatch, getState) => {
  console.log(order)
  const {
    userSignin: { userInfo },
  } = getState();
  try {
    const { data } = axios.put(
      `${process.env.REACT_APP_BASE_URL_API}/order/pay/${order._id}`,
      paymentResult,
      {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      }
    );
    dispatch({ type: 'ORDER_PAY_SUCCESS', payload: data });
  } catch (error) {
    const message =
      error.response && error.response.data.message
        ? error.response.data.message
        : error.message;
    dispatch({ type: 'ORDER_PAY_FAIL', payload: message });
  }
};

export const OrderInfo = (orderInfo) => async (dispatch, getState) => {
  dispatch({ type: "ORDER_INFO", payload: orderInfo });
};