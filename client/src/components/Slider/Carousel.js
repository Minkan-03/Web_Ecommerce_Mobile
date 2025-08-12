import React, { useRef } from "react";
import "./Carousel.css";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Carousel() {
  const sliderRef = useRef(null);

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
    appendDots: dots => (
      <div style={{ position: 'absolute', bottom: '10px', width: '100%' }}>
        <ul style={{ margin: '0px' }}> {dots} </ul>
      </div>
    ),
    customPaging: i => (
      <div className="custom-dot"></div>
    )
  };

  return (
    <section id="carousel">
      <div className="carousel">
        <div className="carousel-center">
          <div className="carousel-center-slide">
            <Slider ref={sliderRef} {...settings}>
              <div>
                <img src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/30/51/30512b9286aa60273933891bcfc2fb2d.jpg" alt="Slide 1" />
              </div>
              <div>
                <img src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/d3/35/d335f23e7d0c8098529e42f24b556e93.png" alt="Slide 2" />
              </div>
              <div>
                <img src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/87/31/8731e0f352ab9ab88e42ba114387a0d5.jpg" alt="Slide 3" />
              </div>
              <div>
                <img src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/95/1f/951fcf455fabd314d19e23c4b355dc02.png" alt="Slide 4" />
              </div>
              <div>
                <img src="https://cdnv2.tgdd.vn/mwg-static/topzone/Banner/b6/27/b6274bafb470e9e998add0c2ac0706df.jpg" alt="Slide 5" />
              </div>
            </Slider>
            <div className="carousel-center-move">
              <div className="prev" onClick={() => sliderRef.current.slickPrev()}>
                <LeftOutlined />
              </div>
              <div className="next" onClick={() => sliderRef.current.slickNext()}>
                <RightOutlined />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Carousel;
