import { OrderModel } from "../models/OrderModel.js";
import expressAsyncHandler from "express-async-handler";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export const createOrder = expressAsyncHandler(async (req, res) => {
  const {
    orderItems,
    shippingAddress,
    paymentMethod,
    paymentResult,
    totalPrice,
    status = "pending",
    name,
    user
  } = req.body;

  if (!orderItems || orderItems.length === 0) {
    return res.status(400).send({ message: "Cart is empty" });
  }

  let items = [];

  orderItems.forEach((x) => {
    if (!x.name || !x.qty || !x.salePrice) {
      return res.status(400).send({ message: "Missing required item details" });
    }

    let item = {
      name: x.name,
      quantity: parseInt(x.qty, 10),
      price: parseFloat(x.salePrice),
    };

    if (isNaN(item.quantity) || isNaN(item.price)) {
      return res.status(400).send({ message: "Invalid quantity or price" });
    }

    items.push(item);
  });

  const orderGhn = {
    "payment_type_id": 2,
    "note": "Tintest 123",
    "required_note": "KHONGCHOXEMHANG",
    "from_name": "TinTest124",
    "from_phone": "0987654321",
    "from_address": "72 Thành Thái, Phường 14, Quận 10, Hồ Chí Minh, Vietnam",
    "from_ward_name": "Phường 14",
    "from_district_name": "Quận 10",
    "from_province_name": "HCM",
    "return_phone": "0332190444",
    "return_address": "39 NTT",
    "return_district_id": null,
    "return_ward_code": "",
    "client_order_code": "",
    "to_name": "TinTest124",
    "to_phone": "0987654321",
    "to_address": "72 Thành Thái, Phường 14, Quận 10, Hồ Chí Minh, Vietnam",
    "to_ward_code": "20308",
    "to_district_id": 1444,
    "cod_amount": 200000,
    "content": "Theo New York Times",
    "weight": 200,
    "length": 1,
    "width": 19,
    "height": 10,
    "pick_station_id": 1444,
    "deliver_station_id": null,
    "insurance_value": 222,
    "service_id": 0,
    "service_type_id": 2,
    "coupon": null,
    "pick_shift": [
      2
    ],
    "items": items
  };

  try {
    const { data } = await axios.post(
      "https://dev-online-gateway.ghn.vn/shiip/public-api/v2/shipping-order/create",
      orderGhn,
      {
        headers: {
          'Content-Type': 'application/json',
          ShopId: process.env.SHOP_ID,
          token: process.env.TOKEN_GHN,
        }
      }
    );

    const order = new OrderModel({
      order_code: data.data.order_code,
      to_ward_code: req.body.to_ward_code,
      to_district_id: req.body.to_district_id,
      cancelOrder: false,
      orderItems,
      shippingAddress: {
        province: shippingAddress.province,
        district: shippingAddress.district,
        ward: shippingAddress.ward,
        detail: shippingAddress.more,
        name: shippingAddress.name,
        phone: shippingAddress.phone,
      },
      paymentMethod,
      paymentResult: paymentResult
        ? {
          id: paymentResult.id,
          status: paymentResult.status,
          update_time: paymentResult.update_time,
          email_address: paymentResult.payer?.email_address,
        }
        : "",
      totalPrice,
      status,
      name,
      user,
    });

    const createdOrder = await order.save();
    res.status(201).send({ message: "New order created", order: createdOrder });
  } catch (error) {
    console.error("Error occurred during order creation:", error.response?.data || error.message);
    res.status(500).send({ message: "Error processing request." });
  }
});

export const clientCancelOrder = expressAsyncHandler(async (req, res) => {
  const updateOrder = await OrderModel.findById({ _id: req.params.id })

  if (updateOrder) {
    updateOrder.cancelOrder = true
    await updateOrder.save()
  }
  res.send(updateOrder)
});

export const updateOrder = expressAsyncHandler(async (req, res) => {
  // let updateOrder = await OrderModel.findById({ _id: req.params.id });

  // if (updateOrder) {
  //   let items = [];
  //   updateOrder.orderItems.map((x) => {
  //     let item = {};
  //     item.name = x.name;
  //     item.quantity = parseInt(x.qty);
  //     item.price = x.salePrice;

  //     items.push(item);
  //   });

  //   const orderGhn = {
  //     "payment_type_id": 2,
  //     "note": "Nhận hàng",
  //     "required_note": "CHOTHUHANG",
  //     "from_name": "TinTest124",
  //     "from_phone": "0989109053",
  //     "from_address": "Hà Nội, Việt Nam",
  //     "from_ward_name": "Cầu Giấy",
  //     "from_district_name": "Cầu Giấy",
  //     "from_province_name": "HN",
  //     "return_phone": "0989109053",
  //     "return_address": "Hà Nội, Việt Nam",
  //     "return_district_id": null,
  //     "return_ward_code": "",  // Ensure this is correct or remove if unnecessary
  //     "client_order_code": "",  // Replace with correct client order code if applicable
  //     "to_name": updateOrder.shippingAddress.name,
  //     // "to_phone": updateOrder.shippingAddress.phone,
  //     "to_phone": "0989109053",
  //     "to_address": `${updateOrder.shippingAddress.province}, ${updateOrder.shippingAddress.district}, ${updateOrder.shippingAddress.ward}, ${updateOrder.shippingAddress.detail}`,
  //     "to_ward_code": updateOrder.shippingAddress.wardCode || "20308",  // Make dynamic if needed
  //     "to_district_id": updateOrder.shippingAddress.districtId || 1444,  // Make dynamic if needed
  //     "cod_amount": updateOrder.paymentMethod === "payOnline" ? 0 : updateOrder.totalPrice,
  //     "content": "Content",
  //     "weight": 200,  // Adjust if necessary
  //     "length": 1,
  //     "width": 19,
  //     "height": 10,
  //     "pick_station_id": 1444,  // Adjust based on correct station ID
  //     "deliver_station_id": null,
  //     "insurance_value": 10000,
  //     "service_id": 0,
  //     "service_type_id": 2,
  //     "coupon": null,
  //     "pick_shift": [2],
  //     "items": items  // Ensure items is an array of objects, each with required fields for GHN
  //   };


  //   updateOrder.order_code = req.params.id;
  //   await updateOrder.save();

  //   try {
  //     // Make the POST request to the GHN API
  //     const { data } = await axios.post(
  //       "https://dev-online-gateway.ghn.vn/shiip/public-api/v2/shipping-order/create",
  //       orderGhn,  // Pass orderGhn as the body
  //       {
  //         headers: {
  //           'Content-Type': 'application/json',
  //           ShopId: process.env.SHOP_ID,
  //           token: process.env.TOKEN_GHN,
  //         }
  //       }
  //     );
  //     const order_code = data.data.order_code;

  //     updateOrder.order_code = order_code;
  //     await updateOrder.save();
  //     res.send(updateOrder);

  //   } catch (error) {
  //     console.error("Error occurred while sending request to GHN API:", error.response ? error.response.data : error.message);
  //     res.status(500).send({ msg: "Error processing request." });
  //   }

  // } else {
  //   res.send({ msg: "product not found" });
  // }
});

export const PrintOrderGhn = expressAsyncHandler(async (req, res) => {
  try {
    const order = await OrderModel.findById(req.params.id);

    console.log("order: " + JSON.stringify(order))
    console.log("order: " + order.order_code)

    if (!order) {
      return res.status(404).send({ message: 'Order not found' });
    }

    const { data } = await axios.get(
      'https://dev-online-gateway.ghn.vn/shiip/public-api/v2/a5/gen-token',
      {
        headers: {
          token: process.env.TOKEN_GHN,
        },
        params: {
          order_codes: order.order_code,
        },
      }
    );

    console.log('PrintOrderGhn - token data: ', data);

    const token = data.data.token;
    order.token = token;
    await order.save();

    const result = await axios.get(
      `https://dev-online-gateway.ghn.vn/a5/public-api/printA5?token=${token}`,
      {
        headers: {
          Token: process.env.TOKEN_GHN,
        },
      }
    );

    return res.status(200).send({ url: `https://dev-online-gateway.ghn.vn/a5/public-api/printA5?token=${token}` });

  } catch (error) {
    console.error('PrintOrderGhn error: ', error);
    return res.status(500).send({ message: 'An error occurred while generating the print token' }); // Send 500 error
  }
});


export const GetAllOrder = expressAsyncHandler(async (req, res) => {
  //await OrderModel.remove()
  const Order = await OrderModel.find({}).sort({ createdAt: -1 });

  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order" });
  }
});

export const GetAllOrderPaypal = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({ paymentMethod: "payOnline" }).sort({
    createdAt: -1,
  });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order" });
  }
});

export const GetAllOrderPendding = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({
    $or: [{ status: "pendding" }, { paymentMethod: "payOnline" }],
  }).sort({
    createdAt: -1,
  });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order" });
  }
});

export const GetAllOrderShipping = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({ status: "shipping" }).sort({
    createdAt: -1,
  });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order" });
  }
});

export const GetAllOrderPaid = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({ status: "paid" }).sort({
    createdAt: -1,
  });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order" });
  }
});

export const DeleteOrder = expressAsyncHandler(async (req, res) => {
  const deleteOrder = await OrderModel.findById({ _id: req.params.id });

  if (deleteOrder) {
    await deleteOrder.deleteOne();
    res.send({ message: "Delete order successful!" });
  } else {
    res.send("Something went wrong!");
  }
});

export const ShippingProduct = expressAsyncHandler(async (req, res) => {
  const status = "shipping";
  const Order = await OrderModel.findById({ _id: req.params.id });
  if (Order) {
    Order.status = status;
    await Order.save();
    res.send(Order);
  } else {
    res.status(401).send({ message: "Not found order!" });
  }
});

export const PaidProduct = expressAsyncHandler(async (req, res) => {
  const status = "paid";
  const Order = await OrderModel.findByIdAndUpdate(
    { _id: req.params.id },
    { status: status }
  );
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "Not found order!" });
  }
});

// --------------------    user

export const GetOrderByUser = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({ user: req.params.id }).sort({
    createdAt: -1,
  });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order by user" });
  }
});

export const GetOrderPaypalByUser = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({
    user: req.params.id,
    paymentMethod: "payOnline",
  }).sort({ createdAt: -1 });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order by user" });
  }
});

export const GetOrderPenddingByUser = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({
    user: req.params.id,
    status: "pendding",
  }).sort({ createdAt: -1 });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order by user" });
  }
});

export const GetOrderShippingByUser = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({
    user: req.params.id,
    status: "shipping",
  }).sort({ createdAt: -1 });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order by user" });
  }
});

export const GetOrderPaidByUser = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({
    user: req.params.id,
    status: "paid",
  }).sort({ createdAt: -1 });
  if (Order) {
    res.send(Order);
  } else {
    res.status(401).send({ message: "no order by user" });
  }
});

export const GetAllOrderInAMonth = expressAsyncHandler(async (req, res) => {
  const Order = await OrderModel.find({
    createdAt: {
      $gte: new Date(2024, 10, 1),
      $lt: new Date(2024, 10, 30),
    },
  });

  if (Order) {
    res.send(Order);
  } else {
    res.status(400).send({ message: "no product in a month" });
  }
});

