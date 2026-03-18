import { Country } from "../App";

type Props = {
  country: Country;
};

export default function CountryCard({ country }: Props) {
  return (
    <div className="country-box">
      <img
        src={country.flags.png}
        alt={country.flags.alt || `Bandeira de ${country.name.common}`}
        className="flag"
      />

      <h2>{country.name.common}</h2>

      <div className="info">
        <p>
          <strong>Nome:</strong> {country.name.common}
        </p>
        <p>
          <strong>Capital:</strong> {country.capital?.[0] || "Não informada"}
        </p>
        <p>
          <strong>População:</strong>{" "}
          {country.population.toLocaleString("pt-BR")}
        </p>
        <p>
          <strong>Região:</strong> {country.region}
        </p>
        <p>
          <strong>Bandeira:</strong> exibida acima
        </p>
      </div>
    </div>
  );
}
