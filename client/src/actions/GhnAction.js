import axios from "axios";



export const createOrderGhn = (orderId) => async (dispatch) => {
  try {
    const { data } = await axios.post(
      `${process.env.REACT_APP_BASE_URL_API}/order/update/${orderId}`
    );
    dispatch({ type: "CREATE_ORDER_GHN", payload: data });
  } catch (error) {
    dispatch({ type: "CREATE_ORDER_GHN_FAIL", payload: error });
  }
};


export const PrintOrderGhn = (orderId) => async (dispatch) => {
  console.log(orderId);
  try {
    const { data } = await axios.get(
      `${process.env.REACT_APP_BASE_URL_API}/order/print/${orderId}`
    );

    if (data.url) {
      window.open(data.url, '_blank');
    }

    dispatch({ type: "PRINT_ORDER_GHN", payload: data.url });
  } catch (error) {
    console.log(error);
  }
};