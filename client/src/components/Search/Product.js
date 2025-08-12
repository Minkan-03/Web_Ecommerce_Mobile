import React from 'react';
import { useDispatch } from 'react-redux'; // Thêm useDispatch để sử dụng Redux
import { AddToCart } from '../../actions/CartAction'; // Nhập hành động AddToCart
import { formatPrice } from '../../untils/index'; // Kiểm tra lại đường dẫn tới utils
import { message } from 'antd'; // Thêm thông báo

function Product(props) {
    const { product } = props;
    const dispatch = useDispatch(); // Khởi tạo dispatch

    // Hàm hiển thị thông báo thành công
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

    // Hàm thêm sản phẩm vào giỏ hàng
    const AddProductToCart = async (event, product) => {
        event.preventDefault(); // Ngăn chặn hành vi mặc định của thẻ <a>
        const action = AddToCart(product); // Tạo hành động thêm sản phẩm
        await dispatch(action); // Gọi dispatch
        success(); // Hiển thị thông báo thành công
    };

    return (
        <div className="hotsale-listproduct-product">
            <a href={`/detail/${product._id}`}>
                <img src={product.image} alt={product.name} /> {/* Thêm alt cho ảnh */}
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
                <a href="/cart" onClick={(e) => AddProductToCart(e, product)}>Mua Ngay</a> {/* Sửa đổi để truyền event */}
            </div>
        </div>
    );
}

export default Product;
