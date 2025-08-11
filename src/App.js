import logo from './logo.svg';
import './App.css';
import HomePage from './HomePage';
import {createTheme, MantineProvider} from '@mantine/core';
import '@mantine/core/styles.css';
import Projects from './Projects';
import { BrowserRouter, Routes,Route } from 'react-router-dom';
import Header from './Header';
import { details } from './ProjectData';
import Skills from './Skills';
import Education from './Education';
import Contact from './Contact';

function App() {

  const theme=createTheme({
      colors:{
        'turq': ['#effefa','#cafdf3','#95faea','#58f0dc','#40e0d0','#0cc0b1','#079a91','#0a7b75','#0d625e','#10514e','#023131',],
      'pink': ['#fff1f3','#ffe3e7','#ffc0cb','#ffa2b3','#fe6e8b','#f83b66','#e51951','#c20e43','#a20f40','#8a113c','#4d041c',],
      

      },
      fontFamily:"poppins, sans-serif",
      focusRing:"never",
      primaryShade:4,
    })

  return (
    <MantineProvider defaultColorScheme='dark' theme={theme}>
        <BrowserRouter>
        <div className='relative'>
        
        
          <Routes>
              <Route path='projects' element={<Projects/>}/>
              <Route path='home' element={<HomePage/>}/>
              <Route path='skills' element={<Skills/>}/>
              <Route path='education' element={<Education/>}/>
              <Route path='contact' element={<Contact/>}/>
              <Route path='*' element={<HomePage/>}/>
          </Routes>
        
            
          
        </div>
        </BrowserRouter>
        
    </MantineProvider>
  );
}

export default App;
