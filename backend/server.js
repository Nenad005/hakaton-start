import { DatabaseSync } from 'node:sqlite';
import { fileURLToPath } from 'node:url';
import cors from 'cors';
import express from 'express';

const db = new DatabaseSync(fileURLToPath(new URL('./notes.sqlite', import.meta.url)));
db.exec('BEGIN IMMEDIATE');
try {
  const notesTable = db.prepare("SELECT name FROM sqlite_schema WHERE type = 'table' AND name = 'notes'").get();
  if (!notesTable) {
    db.exec(`
      CREATE TABLE notes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL
      );

      INSERT INTO notes (title, content) VALUES
        ('Plan za hakaton', 'Podeli zadatke sa ekipom i zapiši šta treba da završimo do pauze.'),
        ('Spisak za radionicu', 'Ponesi laptop, punjač i svesku za skice. Proveri da li radi Wi-Fi.'),
        ('Ideja za projekat', 'Napravi stranicu na kojoj učenici mogu da razmenjuju udžbenike.'),
        ('Provera na telefonu', 'Otvori stranicu na užem ekranu i proveri da li su dugmad čitljiva.'),
        ('Priprema prezentacije', 'Izaberi jedan primer i pokaži kako ga korisnik prolazi od početka do kraja.'),
        ('Pitanje za ekipu', 'Dogovorite se koji deo aplikacije želite da pokažete na završnoj prezentaciji.');
    `);
  }
  db.exec('COMMIT');
} catch (error) {
  db.exec('ROLLBACK');
  throw error;
}

const listNotes = db.prepare('SELECT id, title, content FROM notes ORDER BY id DESC');
const getNote = db.prepare('SELECT id, title, content FROM notes WHERE id = ?');
const createNote = db.prepare('INSERT INTO notes (title, content) VALUES (?, ?) RETURNING id, title, content');
const updateNote = db.prepare('UPDATE notes SET title = ?, content = ? WHERE id = ? RETURNING id, title, content');
const deleteNote = db.prepare('DELETE FROM notes WHERE id = ?');

const app = express();
app.use(cors({ origin: ['http://localhost:5173', 'http://127.0.0.1:5173'] }));
app.use(express.json());

function validateNote(req, res, next) {
  const { title, content = '' } = req.body ?? {};

  if (typeof title !== 'string' || !title.trim() || typeof content !== 'string') {
    return res.status(400).json({ error: 'Unesi naslov. Sadržaj mora biti tekst.' });
  }

  req.note = { title: title.trim(), content };
  next();
}

app.param('id', (req, res, next, value) => {
  const id = Number(value);
  if (!/^[1-9]\d*$/.test(value) || !Number.isSafeInteger(id)) {
    return res.status(400).json({ error: 'ID mora biti pozitivan ceo broj.' });
  }

  req.noteId = id;
  next();
});

app.get('/api/notes', (_req, res) => {
  res.json(listNotes.all());
});

app.get('/api/notes/:id', (req, res) => {
  const note = getNote.get(req.noteId);
  if (!note) return res.status(404).json({ error: 'Beleška nije pronađena.' });

  res.json(note);
});

app.post('/api/notes', validateNote, (req, res) => {
  const note = createNote.get(req.note.title, req.note.content);
  res.status(201).json(note);
});

app.put('/api/notes/:id', validateNote, (req, res) => {
  const note = updateNote.get(req.note.title, req.note.content, req.noteId);
  if (!note) return res.status(404).json({ error: 'Beleška nije pronađena.' });

  res.json(note);
});

app.delete('/api/notes/:id', (req, res) => {
  const result = deleteNote.run(req.noteId);
  if (result.changes === 0) return res.status(404).json({ error: 'Beleška nije pronađena.' });

  res.status(204).end();
});

app.use((err, _req, res, _next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Telo zahteva nije ispravan JSON.' });
  }
  if (err.type === 'entity.too.large') {
    return res.status(413).json({ error: 'Telo zahteva je preveliko.' });
  }

  console.error(err);
  res.status(500).json({ error: 'Greška na serveru.' });
});

const port = Number(process.env.PORT ?? 3101);
app.listen(port, '127.0.0.1', () => {
  console.log(`Notes API: http://127.0.0.1:${port}/api/notes`);
});
