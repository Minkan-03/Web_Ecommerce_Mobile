import React from 'react';
import './Footer.css'


function Footer(props) {
    return (
        <section id="footer">
            <div className="footer">
                <div className="footer-top">
                    <div className="footer-top-name">
                        <h2>Mobi Store</h2>
                    </div>
                    <div className="footer-top-about">
                        <h2>about</h2>
                        <ul>
                            <li>
                                <a>Về Chúng Tôi</a>
                            </li>
                            <li>
                                <a>Blog</a>
                            </li>
                            <li>
                                <a>Cơ Hội Nghề Nghiệp</a>
                            </li>
                            <li>
                                <a>Cửa Hàng</a>
                            </li>
                        </ul>
                    </div>
                    <div className="footer-top-sp">
                        <h2>thông tin liên hệ</h2>
                        <p>Hỗ trợ 028.71.087.088 (07:00-21:00)</p>
                        <p>Vận chuyển 1800 6936 (07:00-21:00)</p>
                    </div>
                    <div className="footer-top-delivery">
                        <h2>Giao hàng</h2>
                        <ul>
                            <li>
                                <a>Phương thức vận chuyển</a>
                            </li>
                            <li>
                                <a>Thanh toán đơn hàng</a>
                            </li>
                            <li>
                                <a>Khuyến mãi</a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="footer-bot">
                 
                </div>
            </div>
        </section>
    );
}

export default Footer;