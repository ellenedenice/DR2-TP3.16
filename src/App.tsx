import { useEffect, useState } from "react";
import CountryCard from "./componentes/CountryCard";
import "./styles.css";

export type Country = {
  name: {
    common: string;
  };
  capital?: string[];
  population: number;
  region: string;
  flags: {
    png: string;
    alt?: string;
  };
};

export default function App() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchCountries() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("https://restcountries.com/v3.1/all");

        if (!response.ok) {
          throw new Error("Erro ao carregar os países.");
        }

        const data: Country[] = await response.json();
        setCountries(data);
      } catch (err) {
        console.error(err);
        setError("Não foi possível carregar os países.");
      } finally {
        setLoading(false);
      }
    }

    fetchCountries();
  }, []);

  function surpriseMe() {
    if (countries.length === 0) {
      setError("A lista de países ainda não foi carregada.");
      return;
    }

    const randomIndex = Math.floor(Math.random() * countries.length);
    setSelectedCountry(countries[randomIndex]);
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Descubra um País</h1>
        <p className="subtitle">
          Clique no botão para ver um país aleatório com 5 informações.
        </p>

        <button className="button" onClick={surpriseMe}>
          Me Surpreenda
        </button>

        {loading && <p className="message">Carregando países...</p>}
        {error && <p className="error">{error}</p>}

        {!loading && !error && selectedCountry && (
          <CountryCard country={selectedCountry} />
        )}
      </div>
    </div>
  );
}
