import { useEffect, useState } from "react"
import "./style.css"

function NotesList({ notes }) {
  function transformisatiBelesku(data) {
    return <article className="beleska" key={data.id}>
      <div className="naslov-akcije">
        <h3 className="unos-naslova">{data.title}</h3>
        <div className="akcije-beleske">
          <button className="dugme-ikona izmeni" type="button" aria-label="Izmeni belešku">
            <img src="/icons/edit.svg" alt="" width="20" height="20"/>
          </button>
          <button className="dugme-ikona obrisi" type="button" aria-label="Obriši belešku">
            <img src="/icons/delete.svg" alt="" width="20" height="20"/>
          </button>
        </div>
      </div>
      <p>{data.content}</p>
    </article>
  }

  return <div className="beleske">{notes.map(transformisatiBelesku)}</div>
}

export default function App() {
  const [notes, setNotes] = useState([])

  useEffect(() => {
    async function loadNotes() {
      const response = await fetch("http://localhost:3101/api/notes")
      const data = await response.json()
      setNotes(data)
    }

    loadNotes()
  }, [])

  return (
    <div className="moj-wrapper">
      <header className="moj-header">
        <h1 className="naziv">FON Beleške</h1>
      </header>
      <main className="moj-body">
        <div className="body-naslov">
          <h2>Tvoje beleške</h2>
        </div>
        <NotesList notes={notes} />
      </main>
      <footer className="moj-footer">
        <p>Marko Nenadović · Sva prava zadržana</p>
      </footer>
    </div>
  )
}
