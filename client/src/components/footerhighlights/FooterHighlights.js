// FooterHighlights.js
import React from 'react';
import './FooterHighlights.css';
import iconCheck from '../assets/icons/icon-check.png';
import iconTruck from '../assets/icons/icon-truck.png';
import iconShield from '../assets/icons/icon-shield.png';
import iconRefresh from '../assets/icons/icon-refresh.png';

function FooterHighlights() {
    return (
        <div className="footer-highlights">
            <div className="highlight-item">
                <img src={iconCheck} alt="Icon Check" className="icon" />
                <p>Mẫu mã đa dạng, <br /> chính hãng</p>
            </div>
            <div className="highlight-item">
                <img src={iconTruck} alt="Icon Truck" className="icon" />
                <p>Giao hàng toàn quốc</p>
            </div>
            <div className="highlight-item">
                <img src={iconShield} alt="Icon Shield" className="icon" />
                <p>Bảo hành có cam kết <br /> tới 12 tháng</p>
            </div>
            <div className="highlight-item">
                <img src={iconRefresh} alt="Icon Refresh" className="icon" />
                <p>Đổi trả dễ dàng</p>
            </div>
        </div>
    );
}

export default FooterHighlights;
