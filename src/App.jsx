import React from 'react'
import Navbar from './Component/Navbar'
import CardTest from './Component/CardTest'
import Test from './Component/Test'
import {Box,Container} from '@mui/material'
import ActionCard from './Component/Pages/ActionCard'
import ActionDisplay from './Component/Pages/ActionDisplay'

function App() {

    return (
      <>
        <Navbar/>
        <Test/>
        
        {/* State */}
        {/* <Container sx={{mt:2}}>
          <Box sx={{display:'flex',gap:2,flexWrap:'wrap'}}>
            {Array(15).fill(<CardTest/>)}
          </Box>
        </Container> */}

        {/* Actions */}
        <Container>
          <ActionDisplay/>
        </Container>
      </>
    )
}
export default App