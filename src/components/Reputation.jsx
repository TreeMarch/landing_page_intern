import { cardsData } from "../data/cardsData";
import Card from "./Cards/page";

export default function Reputation() {
  return (
    <div className="text-center h-96">
      <p className="font-bold text-4xl p-9">Our Reputation</p>
      <div className="flex flex-row items-center justify-center gap-10">
        {cardsData.map((card, index) => (
          <Card
            key={index}
            icon={card.icon}
            title={card.title}
            content={card.content}
          />
        ))}
      </div>
    </div>
  );
}
