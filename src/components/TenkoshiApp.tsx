import { useEffect } from "react";
import { mountAtlas } from "@/game/atlas/mount";

export function TenkoshiApp() {
  useEffect(() => {
    if (!new URLSearchParams(window.location.search).has("atlas")) {
      window.location.replace("/odyssey/index.html");
      return;
    }
    try {
      return mountAtlas();
    } catch (error) {
      const status = document.querySelector("#status");
      if (status) status.textContent = error instanceof Error ? error.message : "The campaign failed to start.";
      return undefined;
    }
  }, []);

  return (
    <main className="atlas">
      <header>
        <div>
          <small>REUNIFICATION ZERO / CAMPAIGN ATLAS</small>
          <h1 id="heading">TENKŌSHI</h1>
        </div>
        <button id="pause" type="button">
          Pause
        </button>
      </header>
      <div className="stage">
        <canvas id="screen" width={960} height={540} aria-label="2D game view" />
        <section id="overlay">
          <div id="panel" />
        </section>
      </div>
      <div id="status" aria-live="polite">
        Select a level or begin the campaign.
      </div>
      <nav id="touch" aria-label="Game controls">
        <div className="pad move">
          <button type="button" data-action="left">
            ◀
          </button>
          <button type="button" data-action="jump">
            Jump
          </button>
          <button type="button" data-action="right">
            ▶
          </button>
        </div>
        <div className="pad act">
          <button type="button" data-action="attack">
            Strike
          </button>
          <button type="button" data-action="dodge">
            Dodge
          </button>
          <button type="button" data-action="guard">
            Guard
          </button>
          <button type="button" data-action="interact">
            Use
          </button>
          <button type="button" data-action="cyber">
            Pulse
          </button>
          <button type="button" data-action="manifest">
            Aura
          </button>
        </div>
      </nav>
      <p className="help">A/D move · Space jump · J strike · Shift dodge · L guard · E pulse · F use · Q aura</p>
    </main>
  );
}
