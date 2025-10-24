export async function searchTrack(artist: string, track: string) {
  try {
    const res = await fetch(
      `https://theaudiodb.com/api/v1/json/2/searchtrack.php?s=${artist}&t=${track}`
    );
    const data = await res.json();
    return data.track?.[0] || null;
  } catch (error) {
    console.error("Error fetching track:", error);
    return null;
  }
}

export async function getTopTracks(artist: string) {
  try {
    const res = await fetch(`/api/tracks?artist=${artist}`);
    const data = await res.json();
    return data.track || [];
  } catch (error) {
    console.error("Error fetching top tracks:", error);
    return [];
  }
}