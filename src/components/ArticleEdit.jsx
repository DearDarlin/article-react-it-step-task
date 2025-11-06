import React, { useState } from "react";
import { Article } from "./Article";

export const ArticleEdit = () => {
  const [title, setTitle] = useState("Моя незабутня подорож до Єгипту");
  const [author, setAuthor] = useState("Дарина Коваленко");
  const [text, setText] = useState("Минулого літа я здійснила свою давню мрію — поїхала у подорож до Єгипту. Це була неймовірна пригода, яку я запам’ятаю назавжди.");
  const [date, setDate] = useState("04.08.2024");

  const [font, setFont] = useState({ family: "Arial", color: "#504f4fff", size: "16px" });
  const [background, setBackground] = useState({ color: "#e0f7fa", image: "" });
  const [layout, setLayout] = useState({ imagePosition: "left", titleAlign: "center" });
  const [image, setImage] = useState("https://kidpassage.com/images/publications/hurgada-avguste-otdyh-pogoda/cover_original.jpg");

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 2fr",
          gap: "20px",
          backgroundColor: "#f5dbf6ff",
          padding: "20px",
          borderRadius: "5px",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1 style={{ textAlign: "center" }}>Стаття</h1>
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Назва" style={{ width: "100%", marginBottom: "10px" }} />
          <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Автор" style={{ width: "100%", marginBottom: "10px" }} />
          <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Текст" style={{ width: "100%", height: "80px", marginBottom: "10px" }} />
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} style={{ width: "100%" }} />
        </div>

        <div>

          <label>Шрифт:</label>
          <select value={font.family} onChange={(e) => setFont({ ...font, family: e.target.value })}>
            <option>Arial</option>
            <option>Georgia</option>
            <option>Times New Roman</option>
            <option>Roboto</option>
          </select>

          <br />
          <label>Колір тексту:</label>
          <input type="color" value={font.color} onChange={(e) => setFont({ ...font, color: e.target.value })} />

          <hr style={{
            border: "none",
            height: "3px",
            background: "#bf41f1ff",
            boxShadow: "0 0 10px #a42fb9ff",
            borderRadius: "10px",
          }} />

          <br />
          <label>Розмір шрифту:</label>
          <input type="number" value={parseInt(font.size)} onChange={(e) => setFont({ ...font, size: e.target.value + "px" })} min="10" max="50" />

          <hr style={{
            border: "none",
            height: "3px",
            background: "#bf41f1ff",
            boxShadow: "0 0 10px #a42fb9ff",
            borderRadius: "10px",
          }} />

          <label>Колір фону:</label>
          <input type="color" value={background.color} onChange={(e) => setBackground({ ...background, color: e.target.value })} />
          <br />
          <label>URL фонової картинки:</label>
          <input type="text" value={background.image} onChange={(e) => setBackground({ ...background, image: e.target.value })} style={{ width: "100%" }} />

          <hr style={{
            border: "none",
            height: "3px",
            background: "#bf41f1ff",
            boxShadow: "0 0 10px #a42fb9ff",
            borderRadius: "10px",
          }} />

          <label>Картинка статті:</label>
          <input type="text" value={image} onChange={(e) => setImage(e.target.value)} placeholder="URL картинки" style={{ width: "100%" }} />

          <hr style={{
            border: "none",
            height: "3px",
            background: "#bf41f1ff",
            boxShadow: "0 0 10px #a42fb9ff",
            borderRadius: "10px",
          }} />

          <label>Картинка:</label>
          <select value={layout.imagePosition} onChange={(e) => setLayout({ ...layout, imagePosition: e.target.value })}>
            <option value="left">Зліва</option>
            <option value="right">Справа</option>
          </select>

          <br />
          <label>Заголовок:</label>
          <select value={layout.titleAlign} onChange={(e) => setLayout({ ...layout, titleAlign: e.target.value })}>
            <option value="left">Ліворуч</option>
            <option value="center">По центру</option>
            <option value="right">Праворуч</option>
          </select>
        </div>
      </div>

      <Article
        title={title}
        author={author}
        text={text}
        date={date}
        font={font}
        background={background}
        layout={layout}
        image={image}
      />
    </div>
  );
};
