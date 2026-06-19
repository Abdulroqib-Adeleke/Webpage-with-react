import Header from "./Header.jsx"
import About from "./About.jsx"
import Hobbies from "./Hobbies.jsx"
import Footer from "./Footer.jsx"

function App() {

    return(
      <>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '100px'}}>

        <Header/>
        
        <About/>
      
        <Hobbies/>

        <Footer/>

      </div>

      </>
    )
}

export default App
