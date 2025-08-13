function Card({ item }) {
  const card = item;
  {
    console.log("cards");
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 w-[400px] m-5 transition-transform transform hover:-translate-y-2 hover:shadow-xl">
      <img
        className="rounded-xl mb-4"
        src={card.imgSrc}
        alt={card.title || "Card image"}
      />
      <p className="text-xl font-bold text-gray-800 mb-2">{card.title}</p>
      <p className="text-gray-600 mb-4">{card.imgSrc === "1.png" ? "this is picture one" : "this is picture two"}</p>
    </div>
  );
}
export default Card;
