import db from "$lib/db.js";

export async function load() {
  return {
    movies: await db.getMovies()
  };
}

export const actions = {
  addToWatchlist: async ({ request }) => {
    console.log("addToWatchlist")

    let formData = await request.formData();
    let id = formData.get("id")

    console.log(id)
    await db.updateMovie({
      _id: id,
      watchlist: true
    })
  },
  removeFromWatchlist: async ({request}) => {
    console.log("removeFromWatchlist")

    let formData = await request.formData();
    let id = formData.get("id")

    console.log(id)
    await db.updateMovie({
      _id: id,
      watchlist: false
    })
  }
}