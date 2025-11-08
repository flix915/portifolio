import Header from "./components/Header"
import Hero from "./components/Hero"
import Projects from "./components/Projects"

function App() {
  return (
    <div>
      <Header />
      <main>
        <Hero />
        <section className="py-5 bg-light">
          <Projects />
        </section>
      </main>
    </div>
  )
}

export default App
