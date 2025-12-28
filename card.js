// card.js
function Card(props) {
  return React.createElement(
    "div",
    { className: "card" },
      [
      React.createElement("img", { src: props.img, width: 120 }),
      React.createElement("h3", null, props.name),
      React.createElement("p", null, props.detail)
    ]
     
  );
}



export default Card;

