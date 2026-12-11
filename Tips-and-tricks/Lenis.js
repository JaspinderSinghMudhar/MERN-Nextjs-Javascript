// Lenis Basic Setup for Smooth Scrolling in React

// npm i lenis 

import { ReactLenis, useLenis } from 'lenis/react'

function App() {
  const lenis = useLenis((lenis) => {
  })
  return (
    <>
      <ReactLenis root> // Wrap the contant in this to apply it on all the pages
        <Header />
        <Footer />
      </ReactLenis> // Wrap the contant in this to apply it on all the pages
    </>
  )
}

export default App