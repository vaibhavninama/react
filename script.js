// script.js
import Card from "./card.js";
import cardData from "./data.js"

let cards = cardData.map(item =>
  React.createElement(Card, {
    img: item.img,
    name: item.name,
    detail: item.detail
  })
);

const app = React.createElement(
  "div",
  {id:"box"},
  cards
  
);


const root = ReactDOM.createRoot(document.querySelector(".root"));
root.render(app);
