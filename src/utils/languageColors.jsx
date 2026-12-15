const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Java: '#b07219',
  C: '#555555',
  'C++': '#f34b7d',
  'C#': '#178600',
  Go: '#00ADD8',
  Rust: '#dea584',
  PHP: '#4F5D95',
  Ruby: '#701516',
  Swift: '#F05138',
  Kotlin: '#A97BFF',
  Dart: '#00B4AB',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Sass: '#a53b70',
  Less: '#1d365d',
  Shell: '#89e051',
  PowerShell: '#012456',
  Batchfile: '#C1F12E',
  Vue: '#41b883',
  Svelte: '#ff3e00',
  Astro: '#ff5a03',
  'Jupyter Notebook': '#DA5B0B',
  R: '#198CE7',
  MATLAB: '#e16737',
  Julia: '#a270ba',
  Lua: '#000080',
  Perl: '#0298c3',
  Scala: '#c22d40',
  Haskell: '#5e5086',
  Elixir: '#6e4a7e',
  Erlang: '#B83998',
  Clojure: '#db5855',
  'F#': '#b845fc',
  OCaml: '#ef7a08',
  'Objective-C': '#438eff',
  Dockerfile: '#384d54',
  Makefile: '#427819',
  Nix: '#7e7eff',
  Zig: '#ec915c',
  Nim: '#ffc200',
  Crystal: '#000100',
  Solidity: '#AA6746',
  CoffeeScript: '#244776',
  SQL: '#e38c00',
  PLpgSQL: '#336790',
  TeX: '#3D6117',
  Assembly: '#6E4C13',
  Handlebars: '#f7931e',
  EJS: '#a91e50',
  Pug: '#a86454',
  MDX: '#fcb32c',
  Stylus: '#ff6347',
  'Vim Script': '#199f4b',
  Verilog: '#b2b7f8',
  Fortran: '#4d41b1',
  Racket: '#3c5caa',
};

const FALLBACK_COLOR = '#ededed';

const LOOKUP = Object.fromEntries(
  Object.entries(LANGUAGE_COLORS).map(([name, color]) => [name.toLowerCase(), color])
);

export function getLanguageColor(language) {
  if (!language) return 'transparent';
  return LOOKUP[language.toLowerCase()] ?? FALLBACK_COLOR;
}

export default getLanguageColor;
