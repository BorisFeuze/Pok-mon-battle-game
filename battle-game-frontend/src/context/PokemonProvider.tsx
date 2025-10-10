import { useState, useEffect, type ReactNode } from "react";
import { toast } from "react-toastify";
import { PokemonContext } from ".";
import { getPokemons, getUsers } from "../data";

const PokemonProvider = ({ children }: { children: ReactNode }) => {
  // Store events in state
  const [pokemons, setPokemons] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const abortController = new AbortController();

    (async () => {
      try {
        const usersData = await getUsers();

        setUsers(usersData);

        console.log(usersData);
      } catch (error) {
        if (error.name === "AbortError") {
          toast.info("Fetch Aborted");
        } else {
          toast.error(error.message || "Something went wrong");
        }
      }
    })();

    // Cleanup: abort API request when component unmounts
    return () => {
      abortController.abort();
    };
  }, []);

  useEffect(() => {
    const abortController = new AbortController();

    (async () => {
      try {
        // const pokemonData = await getPokemons();

        setPokemons(pokemonData);

        ("console.log(pokemonData); // Save events in state");
      } catch (error) {
        if (error.name === "AbortError") {
          toast.info("Fetch Aborted");
        } else {
          toast.error(error.message || "Something went wrong");
        }
      }
    })();

    // Cleanup: abort API request when component unmounts
    return () => {
      abortController.abort();
    };
  }, []);

  // Provide events state to children via context
  return (
    <PokemonContext
      value={{ pokemons, setPokemons, loading, setLoading, users }}
    >
      {children}
    </PokemonContext>
  );
};

export default PokemonProvider;
