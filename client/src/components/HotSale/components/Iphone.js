import React, { useEffect, useState } from 'react';
import axios from 'axios'
import ListProduct from '../ListProduct'
import { handlePercentDiscount } from '../../../untils/index'
import { useDispatch } from 'react-redux';
import logo from '../../assets/icons/iphone-logo.png'; // thay đổi đường dẫn nếu cần


function Iphone(props) {
    const dispatch = useDispatch();
    const [hotIphone, setHotIphone] = useState([]);

    useEffect(() => {
        async function FetchApi() {
            try {
                const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/products/iphone`);
                setHotIphone(data);
            } catch (error) {
                console.log(error);
            }
        }
        FetchApi();
    }, []);

    return (
        <section id="hotsale iphone" style={{ textAlign: 'center' }}>
            <div className="hotsale">
                <img src={logo} alt="iPhone Logo" style={{ width: '220px' }} /> {/* Điều chỉnh kích thước logo */}
                {
                    hotIphone.length > 0 ? (
                        <ListProduct HotSaleProducts={handlePercentDiscount(hotIphone)} />
                    ) : ''
                }
            </div>
        </section>
    );
}

export default Iphone;