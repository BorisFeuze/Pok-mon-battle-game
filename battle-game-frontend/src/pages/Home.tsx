import { useEffect, useState } from "react";
import { Link } from "react-router";
import gifLoading from "../assets/Pika Sticker.gif";
import { usePokemon } from "@/context";

export default function Home() {
  const { pokemons, setPokemons, loading, setLoading } = usePokemon();

  console.log(pokemons);

  function typeColor(type: string) {
    switch (type) {
      case "fire":
        return "#F08030";
      case "water":
        return "#6890F0";
      case "grass":
        return "#78C850";
      case "electric":
        return "#F8D030";
      case "psychic":
        return "#F85888";
      case "ice":
        return "#98D8D8";
      case "dragon":
        return "#7038F8";
      case "dark":
        return "#705848";
      case "fairy":
        return "#EE99AC";
      case "poison":
        return "#A040A0";
      default:
        return "#A8A878";
    }
  }

  useEffect(() => {
    const getPokemons = async () => {
      const URL = "https://pokeapi.co/api/v2/pokemon?limit=1500";

      try {
        const res = await fetch(URL);
        const data = await res.json();

        const detailedPokemons = await Promise.all(
          data.results.map(async (p: { name: string; url: string }) => {
            const res = await fetch(p.url);
            return await res.json();
          })
        );

        setPokemons(detailedPokemons);
      } catch (err) {
        console.error("Error loading Pokémon:", err);
      } finally {
        setLoading(false);
      }
    };
    getPokemons();
  }, []);

  // Loading con Pikachu che corre
  if (loading)
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <img src={gifLoading} alt="Pikachu running" className="w-40 h-auto" />
        <progress className="progress w-40 mt-10"></progress>
      </div>
    );

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {pokemons.map((p, i) => (
        <Link
          key={i}
          to={`/pokemon/${p.id}`}
          className="border rounded-lg p-4 hover:bg-gray-100 text-center"
        >
          <h3 className="capitalize">{p.name}</h3>
          <img
            src={p.sprites.front_default}
            alt={p.name}
            className="w-[10rem] m-auto"
          />
          <div className="mt-2 space-y-2">
            {p.stats.map((s) => (
              <div key={s.stat.name}>
                <div className="flex justify-between mb-1 text-sm">
                  <span className="capitalize">
                    {s.stat.name.replace("-", " ")}
                  </span>
                  <span>{s.base_stat}</span>
                </div>
                <div className="w-full bg-gray-200 h-3 rounded">
                  <div
                    className="bg-blue-500 h-3 rounded"
                    style={{ width: `${(s.base_stat / 250) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}

            <div className="flex gap-2 mt-2">
              {p.types.map((t, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded text-white text-xs mt-5"
                  style={{ backgroundColor: typeColor(t.type.name) }}
                >
                  <b>{t.type.name.toUpperCase()}</b>
                </span>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
