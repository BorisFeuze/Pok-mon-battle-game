import { Link, useNavigate } from "react-router";
import gifLoading from "../assets/Pika Sticker.gif";
import { usePokemon } from "@/context";
import { typeColor } from "@/utils";

export default function Home() {
  const { pokemons, loading, setPokemonId } = usePokemon();

  // console.log(pokemons);

  const navigate = useNavigate();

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
        <div
          key={i}
          // to={`/pokemon/${p.id}`}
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
              <b
                className="mt-6 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-semibold transition-all cursor-pointer"
                onClick={() => {
                  setPokemonId(p.id), navigate(`/battle`);
                }}
              >
                Catch 'em All!
              </b>
              {/* {p.types.map((t, i) => (
                <span
                  key={i}
                  className="px-4 py-2 rounded text-white text-xs mt-5"
                  style={{ backgroundColor: typeColor(t.type.name) }}
                >
                  <b>{t.type.name.toUpperCase()}</b>
                </span>
              ))} */}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
