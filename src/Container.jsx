import Card from "./Card";

const cardsData = [
  {
    imgSrc: "1.png",
    title: "Working office",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quae, quod ipsa laborum corrupti hic!",
  },
  {
    imgSrc: "2.png",
    title: "office setup",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quae, quod ipsa laborum corrupti hic!",
  },
  {
    imgSrc: "1.png",
    title: "Working office",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quae, quod ipsa laborum corrupti hic!",
  },
  {
    imgSrc: "2.png",
    title: "office setup",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quae, quod ipsa laborum corrupti hic!",
  },
  {
    imgSrc: "1.png",
    title: "Working office",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quae, quod ipsa laborum corrupti hic!",
  },
  {
    imgSrc: "2.png",
    title: "office setup",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Optio quae, quod ipsa laborum corrupti hic!",
  },
];
function Container() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 flex-wrap">
      {cardsData.map((el, idx) => (
        <Card key={idx} item={el} />
      ))}
    </div>
  );
}
export default Container;
