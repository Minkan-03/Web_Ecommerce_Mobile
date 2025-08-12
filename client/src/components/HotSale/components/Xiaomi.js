import React, { useEffect, useState } from 'react';
import axios from 'axios'
import ListProduct from '../ListProduct'

import { handlePercentDiscount } from '../../../untils/index'
import { useDispatch } from 'react-redux';
import logo from '../../assets/icons/xiaomi-logo.png'; // thay đổi đường dẫn nếu cần


function Xiaomi(props) {
    const dispatch = useDispatch();
    const [hotXiaomi, setHotXiaomi] = useState([]);

    useEffect(() => {
        async function FetchApi() {
            try {
                const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/products/xiaomi`);
                setHotXiaomi(data);
            } catch (error) {
                console.log(error);
            }
        }
        FetchApi();
    }, []);

    return (
        <section id="hotsale" style={{ textAlign: 'center' }}>
            <div className="hotsale">
                <img src={logo} alt="Xiaomi Logo" style={{ width: '190px' }} /> {/* Điều chỉnh kích thước logo */}
                {
                    hotXiaomi.length > 0 ? (
                        <ListProduct HotSaleProducts={handlePercentDiscount(hotXiaomi)} />
                    ) : ''
                }
            </div>
        </section>
    );
}

export default Xiaomi;