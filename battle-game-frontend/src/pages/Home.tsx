import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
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
        return "#A8A878"; // normal e altri
    }
  }

  useEffect(() => {
    async function loadPokemons() {
      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=1500");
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
    }
    loadPokemons();
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {pokemons.map((p, i) => (
        <Link
          key={i}
          to={`/`}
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

            {/* Se vuoi mostrare i tipi */}
            <div className="flex gap-2 mt-2">
              {p.types.map((t, i) => (
                <span
                  key={i}
                  className="px-2 py-1 rounded text-white text-xs"
                  style={{ backgroundColor: typeColor(t.type.name) }}
                >
                  {t.type.name}
                </span>
              ))}
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
