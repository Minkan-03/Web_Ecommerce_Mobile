import React from 'react';
import { useDispatch } from 'react-redux';
import { AddToCart } from '../../actions/CartAction';
import { formatPrice } from '../../untils/index';
import { message } from 'antd';

function Product(props) {
    const { product } = props;
    const dispatch = useDispatch();

    const success = () => {
        message.success({
            content: 'Thêm vào giỏ hàng thành công',
            duration: 1,
            className: 'custom-class',
            style: {
                position: 'absolute',
                right: '2rem',
                top: '2rem',
                margin: '1rem 0',
            },
        });
    };

    const AddProductToCart = async (event, product) => {
        event.preventDefault(); // Ngăn chặn hành vi mặc định của thẻ <a>
        const action = AddToCart(product);
        await dispatch(action);
        success();
    };

    return (
        <div className="hotsale-listproduct-product">
            <a href={"/detail/" + product._id}>
                <img src={product.image} alt={product.name} />
                <p className="hotsale-listproduct-product-name">{product.name}</p>
                <div className="price">
                    <span className="price1">{formatPrice(product.salePrice)}đ</span>
                    <span className="price2">{formatPrice(product.price)}đ</span>
                </div>
            </a>
            <div className="discount">
                <p>{product.percentDiscount}%</p>
            </div>
            <div className="buy">
                <a href="/cart" onClick={(e) => AddProductToCart(e, product)}>Mua Ngay</a>
            </div>
        </div>
    );
}

export default Product;
