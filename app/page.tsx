"use client";

import { useEffect, useState, type FormEvent } from "react";
import { campusToday, defaults, priceChoices, statuses, venues } from "@/lib/booking";

type Config = typeof defaults;
type Booking = { id: string; date: string; status: string; price: number; details: Record<string, string> & { games: string[] } };
const url = "/api/bookings";

async function api<T = { ok: boolean }>(path = url, body?: object): Promise<T> {
  const response = await fetch(path, body ? {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  } : { cache: "no-store" });
  const data = await response.json().catch(() => ({})) as T & { error?: string };
  if (!response.ok) throw new Error(data.error || "CampusKit could not complete that action. Please try again.");
  return data;
}

export default function Home() {
  const [config, setConfig] = useState<Config>(defaults);
  const [ready, setReady] = useState(false);
  const [admin, setAdmin] = useState(false);
  const [team, setTeam] = useState(false);
  const [rows, setRows] = useState<Booking[]>([]);
  const [filter, setFilter] = useState("All statuses");
  const [venue, setVenue] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [receipt, setReceipt] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api<{ settings: Config; isAdmin: boolean }>().then((data) => {
      setConfig(data.settings);
      setAdmin(data.isAdmin);
      setReady(true);
    }).catch((issue) => setError(issue.message));
  }, []);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError("");
    setMessage("");
    try { await action(); } catch (issue) { setError((issue as Error).message); }
    finally { setBusy(false); }
  }

  async function loadTeam() {
    const data = await api<{ settings: Config; rows: Booking[] }>(url + "?team");
    setRows(data.rows);
    setConfig(data.settings);
    setTeam(true);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    void run(async () => {
      const result = await api<{ id: string }>(url, {
        ...Object.fromEntries(form), games: form.getAll("games"), price: config.price, consent: form.has("consent"),
      });
      setReceipt(result.id);
    });
  }

  return <>
    <header className="top"><div className="shell bar">
      <a className="brand" href="/"><span className="mark" aria-hidden="true">✦</span> CampusKit<span className="brand-dot">.</span></a>
      <div className="bar-right">{admin && <button className="ghost" disabled={busy} onClick={() => team ? (setTeam(false), setError(""), setMessage("")) : void run(loadTeam)}>{team ? "Booking form" : "Team dashboard"}</button>}<span className="campus">GIKI · Hostel pilot</span></div>
    </div></header>
    <main className={team ? "shell dashboard" : "shell layout"}>
      {team ? <>
        <h1>Team dashboard</h1>
        <p>Review requests and confirm a date after checking with the organiser.</p>
        <p role="alert" className="error">{error}</p><p role="status">{message}</p>
        <details className="panel settings"><summary>Booking settings</summary>
          <form key={JSON.stringify(config)} onSubmit={(event) => {
            event.preventDefault();
            const form = new FormData(event.currentTarget);
            void run(async () => {
              await api(url, { action: "settings", price: Number(form.get("price")), open: form.has("open"), games: String(form.get("games")).split(/\r?\n/).filter((game) => game.trim()) });
              await loadTeam();
              setMessage("Booking settings saved.");
            });
          }}>
            <label>Nightly price (PKR)<input name="price" type="number" defaultValue={config.price} min={1} max={100000} required /></label>
            <label>Games (one per line)<textarea name="games" defaultValue={config.games.join("\n")} required /></label>
            <label className="check"><input type="checkbox" name="open" defaultChecked={config.open} /> Accept advance requests</label>
            <button disabled={busy}>Save settings</button>
          </form>
        </details>
        <div className="list-header"><h2>Requests ({rows.length})</h2><label>Filter by status<select value={filter} onChange={(e) => setFilter(e.target.value)}>{["All statuses", ...statuses].map((status) => <option key={status}>{status}</option>)}</select></label></div>
        {!rows.some((row) => filter === "All statuses" || row.status === filter) && <p>No requests match this view.</p>}
        {rows.filter((row) => filter === "All statuses" || row.status === filter).map((row) => <article className="panel request" key={row.id}>
          <div><h3>{row.details.name}</h3><p>{row.date} · {row.details.time || "Time flexible"} · {row.details.group} players</p><p>{row.details.contact} · {row.details.place || row.details.venue}</p>
          <p>PKR {row.price} · {row.details.intent}{row.details.alternate && " · Backup: " + row.details.alternate}</p>
          {(row.details.games.length > 0 || row.details.notes) && <p>{row.details.games.join(", ")}{row.details.games.length > 0 && row.details.notes && " · "}{row.details.notes}</p>}
          <small>{row.id}</small></div>
          <label>Status<select value={row.status} disabled={busy} onChange={(e) => {
            const status = e.target.value;
            void run(async () => { await api(url, { action: "status", id: row.id, status }); await loadTeam(); setMessage("Request status updated."); });
          }}>{statuses.map((status) => <option key={status}>{status}</option>)}</select></label>
        </article>)}
      </> : <>
        <section className="intro">
          <span className="eyebrow">ADVANCE REQUESTS</span>
          <h1>Game night,<br /><em>sorted.</em></h1>
          <p className="lead">One kit for your next hostel game night. Pick an evening and tell us what your group wants to play.</p>
          <div className="kit">
            <div className="kit-heading"><div><h2>Hostel Game Night Kit</h2><p>One-night rental</p></div><span className="price">PKR {config.price.toLocaleString("en-PK")}</span></div>
            <ul className="chips">{config.games.map((game) => <li key={game}>{game}</li>)}</ul>
          </div>
          <p className="note">Your group arranges the venue. CampusKit will follow up about availability and campus pickup.</p>
        </section>
        <section className="panel booking" aria-labelledby="form-title">
          <h2 id="form-title">{receipt ? "Request received" : "Request your date"}</h2>
          {receipt ? <div role="status"><p>Keep this reference for your records.</p><p className="reference">{receipt}</p><p>Look out for a message from CampusKit about availability. Payment comes after confirmation.</p><button onClick={() => { setReceipt(""); setVenue(""); }}>Start another request</button></div> :
          <>
            <p className="form-intro">We’ll contact you to confirm availability. No payment is due now.</p>
            {error && <p className="error" role="alert">{error}</p>}
            {!ready ? <p role="status">{error ? "Reload the page to try again." : "Loading booking form…"}</p> : !config.open ? <p role="status">Advance requests are currently paused.</p> :
            <form onSubmit={submit}>
              <div className="grid">
                <label>Organizer name<input name="name" autoComplete="name" placeholder="Your name" maxLength={120} required /></label>
                <label>WhatsApp or email<input name="contact" placeholder="03xx… or you@email.com" maxLength={120} required /></label>
                <label>Date needed<input name="date" type="date" min={campusToday()} required /></label>
                <label>Backup date <small>optional</small><input name="alternate" type="date" min={campusToday()} /></label>
                <label>Preferred pickup time <small>optional</small><input name="time" type="time" /></label>
                <label>Group size<input name="group" type="number" placeholder="e.g. 6" min={1} max={99} required /></label>
                <label>Venue status<select name="venue" value={venue} onChange={(e) => setVenue(e.target.value)} required><option value="">Select one</option>{venues.map((value) => <option key={value}>{value}</option>)}</select></label>
                <label>Planned venue {venue !== "Arranged" && <small>optional</small>}<input name="place" placeholder="e.g. Hostel common room" maxLength={120} required={venue === "Arranged"} /></label>
              </div>
              <fieldset><legend>Which games would you play? <small>optional</small></legend>
                <div className="game-options">{config.games.map((game) => <label className="check" key={game}><input type="checkbox" name="games" value={game} />{game}</label>)}</div>
              </fieldset>
              <label>Would you rent at PKR {config.price} per night?<select name="intent" defaultValue="" required><option value="">Select one</option>{priceChoices.map((value) => <option key={value}>{value}</option>)}</select></label>
              <label>Other games or special requests <small>optional</small><textarea name="notes" maxLength={500} placeholder="Anything else your group needs?" /></label>
              <label className="check consent"><input type="checkbox" name="consent" required /> CampusKit may contact me about this request. I’ll wait for confirmation before making plans or paying.</label>
              <button className="primary" disabled={busy}>{busy ? "Sending…" : "Send advance request"}</button>
            </form>}
          </>}
        </section>
      </>}
    </main>
    <footer className="shell footer"><strong>CampusKit</strong><span>Built for game nights at GIKI.</span></footer>
  </>;
}
