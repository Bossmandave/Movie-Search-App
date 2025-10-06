import React from 'react'
import MovieNavigation from '../components/Navigation'
import { Outlet } from 'react-router'

const MovieLayout = () => {
  return (
    <div>
        <MovieNavigation/>
        <Outlet/>
    </div>
  )
}

export default MovieLayout