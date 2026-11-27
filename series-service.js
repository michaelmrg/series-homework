 export function getEpisodeTitle(show, seasonIndex, episodeIndex) 
 {
  return show.seasons[seasonIndex]?.episodes[episodeIndex]?.title;
}
export function getLastSeasonNumber(show)
{
    return show.seasons.length > 0 ? show.seasons[show.seasons.length-1].number : 0;
}
export function getNextSeasonYear(show)
{
    return show.nextSeason?.year ?? "No announcement";
}
