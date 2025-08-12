import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ListProduct from '../ListProduct';
import { handlePercentDiscount } from '../../../untils/index';
import { useDispatch } from 'react-redux';
import logo from '../../assets/icons/samsung-logo.png'; // thay đổi đường dẫn nếu cần

function Samsung(props) {
    const dispatch = useDispatch();
    const [hotSamsung, setHotSamsung] = useState([]);

    useEffect(() => {
        async function FetchApi() {
            try {
                const { data } = await axios.get(`${process.env.REACT_APP_BASE_URL_API}/products/samsung`);
                setHotSamsung(data);
            } catch (error) {
                console.log(error);
            }
        }
        FetchApi();
    }, []);

    return (
        <section id="hotsale" style={{ textAlign: 'center' }}>
            <div className="hotsale">
                <img src={logo} alt="Samsung Logo" style={{ width: '200px' }} /> {/* Thay đổi kích thước ở đây */}
                {
                    hotSamsung.length > 0 ? (
                        <ListProduct HotSaleProducts={handlePercentDiscount(hotSamsung)} />
                    ) : ''
                }
            </div>
        </section>
    );
}

export default Samsung;