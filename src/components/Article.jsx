import React from "react";

export const Article = ({ title, author, text, date, font, background, layout, image }) => {
  const containerStyle = {
    backgroundColor: background.color,
    backgroundImage: background.image ? `url(${background.image})` : "none",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: font.color,
    fontFamily: font.family,
    fontSize: font.size,
    padding: "25px",
    borderRadius: "5px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    transition: "all 0.4s ease",
  };

  const headerStyle = {
    textAlign: layout.titleAlign,
    marginBottom: "20px",
    fontWeight: "bold",
    fontSize: "1.6em",
  };

  const contentWrapper = {
    display: "flex",
    flexDirection: layout.imagePosition === "left" ? "row" : "row-reverse",
    alignItems: "center",
    gap: "20px",
  };

  const imageStyle = {
    width: "280px",
    height: "auto",
    borderRadius: "10px",
    objectFit: "cover",
  };

  const textBlock = {
    flex: 1,
  };

  return (
    <div style={containerStyle}>
      <h2 style={headerStyle}>{title}</h2>
      <div style={contentWrapper}>
        <img src={image} alt="Article" style={imageStyle} />
        <div style={textBlock}>
          <p><b>Автор:</b> {author}</p>
          <p><b>Дата:</b> {date}</p>
          <p>{text}</p>
        </div>
      </div>
    </div>
  );
};
