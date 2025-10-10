import React from "react";
import BgLega from "../assets/Lega_di_Unima_Stadio.png";
import { usePokemon } from "@/context";

// const users = [
//   {
//     position: 1,
//     name: "SuperMario99",
//     wins: 24,
//     score: 9800,
//     pokemonId: 6,
//     color: "from-red-400 to-red-500",
//   },
//   {
//     position: 2,
//     name: "SonicSpeed",
//     wins: 21,
//     score: 9400,
//     pokemonId: 25,
//     color: "from-blue-400 to-blue-500",
//   },
//   {
//     position: 3,
//     name: "LeafTrainer",
//     wins: 20,
//     score: 9000,
//     pokemonId: 1,
//     color: "from-green-400 to-green-500",
//   },
//   {
//     position: 4,
//     name: "PacMaster",
//     wins: 18,
//     score: 8700,
//     pokemonId: 150,
//     color: "from-yellow-400 to-yellow-500",
//   },
//   {
//     position: 5,
//     name: "KirbyFan",
//     wins: 16,
//     score: 8000,
//     pokemonId: 39,
//     color: "from-pink-400 to-pink-500",
//   },
//   {
//     position: 6,
//     name: "PlayerSix",
//     wins: 12,
//     score: 7200,
//     pokemonId: 4,
//     color: "from-gray-300 to-gray-400 text-gray-800",
//   },
// ];

const LeaderBoard = () => {
  const { users } = usePokemon();

  const filteredUsersPoints = users
    .filter((user) => user.points && user.points > 0)
    .sort((a, b) => b.points! - a.points!)

  return (
    <div
      className=" min-h-screen p-6"
      style={{ backgroundImage: `url(${BgLega})` }}
    >
      <div className="bg-red-50 w-[70%] m-auto border-4 border-amber-300 rounded-3xl">
        <div className="flex justify-center mb-6">
          <form className="flex gap-3 mt-8">
            <input
              className="btn shadow-"
              type="checkbox"
              name="frameworks"
              aria-label="Top 5"
            />
            <input
              className="btn"
              type="checkbox"
              name="frameworks"
              aria-label="All"
            />
            <input
              className="btn"
              type="checkbox"
              name="frameworks"
              aria-label="New"
            />
            <input
              className="btn"
              type="checkbox"
              name="frameworks"
              aria-label="Date Release"
            />
            <input className="btn btn-square" type="reset" value="×" />
          </form>
        </div>

        <div className="max-w-3xl mx-auto p-6 rounded-xl">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">Leaderboard</h1>

          <div className="space-y-4">
            {filteredUsersPoints.map((user) => (
              <div
                key={user._id}
                className={`flex items-center justify-between px-6 py-4 rounded-xl bg-gradient-to-r ${
                  user.color
                } shadow ${
                  user.color.includes("gray") ? "text-gray-800" : "text-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold">{user.position}</span>
                  <div>
                    <p className="text-lg font-semibold">{user.name}</p>
                    <p className="text-sm">Wins: {user.wins}</p>
                  </div>
                </div>

                <div className="text-2xl font-bold">{user.score}</div>

                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${user.pokemonId}.png`}
                  alt="pokemon"
                  className="w-30 h-30"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaderBoard;
