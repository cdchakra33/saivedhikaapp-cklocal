import React from "react";
import Slider from "react-slick";
import "./StatsSlider.css";

const StatsSlider = () => {
  const stats = [
    { label: "Total Registered Users", value: 1200 },
    { label: "Total Events Created", value: 58 },
    { label: "Ongoing Activities", value: 14 },
    { label: "Volunteers Engaged", value: 320 },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    autoplay: true,
    autoplaySpeed: 3500,
    arrows: false,
    pauseOnHover: true,
  };

  return (
    <div className="slider-wrapper">
      <div className="slider-container">
        <Slider {...settings}>
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-slide">
              <h3>{stat.value.toLocaleString()}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default StatsSlider;
