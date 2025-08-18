"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const cards = [
  { id: 1, src: "/meet-the-team/TeamMemberOne.svg", name: "Name", designation: "Designation" },
  { id: 2, src: "/meet-the-team/TeamMemberTwo.svg", name: "Name", designation: "Designation" },
  { id: 3, src: "/meet-the-team/TeamMemberThree.svg", name: "Name", designation: "Designation" },
];

const sizes = {
  big: "w-[300px]",
  mid: "w-[220px]",
  small: "w-[150px]",
};

export default function MeetTheTeamAnimation() {
  const [order, setOrder] = useState(cards);

  useEffect(() => {
    const interval = setInterval(() => {
      setOrder((prev) => {
        const [first, ...rest] = prev;
        return [...rest, first];
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex gap-6 justify-center items-end h-[400px]">
      {order.map((card, index) => {
        let sizeClass =
          index === 0 ? sizes.big : index === 1 ? sizes.mid : sizes.small;

        return (
          <motion.div
            key={card.id}
            className={`relative overflow-hidden rounded-3xl bg-gray-200 ${sizeClass}`}
            layout
            transition={{ duration: 0.6 }}
          >
            <Image
              src={card.src}
              alt={card.name}
              width={300}
              height={400}
              className="h-[400px] object-cover"
            />
            <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
              <p className="font-semibold">{card.name}</p>
              <p className="text-sm">{card.designation}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
