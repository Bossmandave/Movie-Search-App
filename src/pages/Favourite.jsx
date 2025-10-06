import React, { useContext } from 'react'
import MovieContext from '../context/MovieContext'


const Favourite = () => {
  const{favorite,removeFavorite} = useContext(MovieContext)
  
  return (
    <aside className=" bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-semibold mb-4 text-gray-700">Favorites</h2>
          {favorite.length === 0 ? (
            <p className="text-gray-500">No favorites yet</p>
          ) : (
            <div className="space-y-3">
              {favorite.map((fav, id) => (
                <div key={fav.imdbID} className="flex gap-3 items-center border-b pb-3">
                  <img 
                    src={fav.Poster} 
                    alt={fav.Title} 
                    className="w-16 h-24 object-cover rounded"
                  />
                  <div>
                    <h4 className="font-medium">{fav.Title}</h4>
                    <p className="text-sm text-gray-600">{fav.Year}</p>
                    <button onClick={()=> removeFavorite(id)} className="text-red-500 text-sm mt-1 hover:text-red-700">
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </aside>
  )
}

export default Favourite