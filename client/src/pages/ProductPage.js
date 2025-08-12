import React from 'react';
import PropTypes from 'prop-types';
import Header from '../components/header/Header';
import AllProduct from '../components/allProduct/AllProduct';
import FooterHighlights from '../components/footerhighlights/FooterHighlights';
import Footer from '../components/footer/Footer'

ProductPage.propTypes = {
    
};

function ProductPage(props) {
    return (
        <div>
            <Header></Header>
            <AllProduct></AllProduct>
            <FooterHighlights></FooterHighlights>
            <Footer></Footer>
        </div>
    );
}

export default ProductPage;