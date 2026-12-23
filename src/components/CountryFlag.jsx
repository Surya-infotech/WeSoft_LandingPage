const CountryFlag = ({ code, alt = '', style, className }) => {
  if (!code) return null;
  const normalized = String(code).trim().toLowerCase();

  return (
    <img
      src={`/flags/${normalized}.svg`}
      alt={alt || normalized.toUpperCase()}
      className={className}
      loading="lazy"
      decoding="async"
      style={style}
    />
  );
};

export default CountryFlag;
