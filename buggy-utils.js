export const getDramas = series => series.filter(show => show.genre === "Drama");

export const getEpisodeById = (season, idText) =>
  season.episodes.find(episode => episode.id === Number(idText));

export const addEpisodeToFirstSeason = (show, episode) => {
  if (show.seasons.length === 0) return { ...show };
  const [firstSeason, ...restSeasons] = show.seasons;
  const updatedFirstSeason = {...firstSeason,episodes: [...firstSeason.episodes, episode],};
  return {...show,seasons: [updatedFirstSeason, ...restSeasons],};
};