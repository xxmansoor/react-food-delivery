import { lazy, Suspense } from 'react';
import Nav from "./Reuseable/Nav"
const Home = lazy(() => import('./components/Home'))
const About_Us = lazy(()=> import('./components/About Us'))
const Contact = lazy(()=> import('./components/Contact'))
const Menu = lazy(()=> import('./components/Menu'))
const Services = lazy(()=> import('./components/Services'))
const Footer = lazy(()=> import('./Reuseable/Footer'))
import { BrowserRouter,Route,Routes} from 'react-router-dom'



function App() {
  return (
    <>
    < BrowserRouter>
    <Suspense fallback={<div>Loading page...</div>}>
     <Nav/>
     <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/About_Us' element={<About_Us/>}/>
      <Route path='/Menu' element={<Menu/>}/>
      <Route path='/Services' element={<Services/>}/>
      <Route path='/Contact' element={<Contact/>}/>
     </Routes>
      <Footer/>
     </Suspense>
    </ BrowserRouter>
    </>
  )
}

export default App
