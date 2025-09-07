import React from 'react'
import { useRoutes } from 'react-router-dom'
import 'react-toastify/dist/ReactToastify.css'

import routes from './routes'

export default function App() {

  const router = useRoutes(routes)

  return (
    <div>
      {router}
    </div>
  )
}