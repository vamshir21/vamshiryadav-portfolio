import { useState, useEffect, type CSSProperties } from "react";
import { Rain } from "./Rain";
import { Icon } from "../Artwork";
import { rainTap, sound, type Settings } from "../audio";

type Props = {
  s: Settings;
  enter: () => void;
  replay: () => void;
  egg: (key: string) => void;
  low: boolean;
};
export function Station({ s, enter, replay, egg, low }: Props) {
  const [power, on] = useState(true),
    [lamp, light] = useState(true),
    [fx, effect] = useState(""),
    [brightness, adjust] = useState(1);
  useEffect(() => {
    if (!fx) return;
    const t = setTimeout(() => effect(""), fx === "key" ? 190 : 3200);
    return () => clearTimeout(t);
  }, [fx]);
  useEffect(() => {
    if (low || !s.ambient || !s.motion) return;
    const timer = setInterval(() => {
      if (!document.hidden) {
        sound("thunder");
        effect("storm");
      }
    }, 42000);
    return () => clearInterval(timer);
  }, [low, s.ambient, s.motion]);
  const raining = s.ambient && !s.muted && s.volume > 0 && s.rain > 0;
  useEffect(() => {
    if (!raining) return;
    let timer: number;
    function tap() {
      if (!document.hidden) rainTap();
      timer = window.setTimeout(tap, 60 + Math.random() ** 2 * 420);
    }
    tap();
    return () => clearTimeout(timer);
  }, [raining]);
  function inspect(name: string) {
    effect(name);
    egg(name);
  }
  return (
    <div
      className={
        "station " +
        (lamp ? "" : "unlit ") +
        (power ? "" : "no-power ") +
        fx +
        (s.ambient ? " weather" : "")
      }
    >
      <div className="stage-art">
        {s.ambient && s.motion && (
          <div className="rain-window">
            <div className="mist" />
            <Rain low={low} />
          </div>
        )}
      </div>
      <button
        className="city-view"
        aria-label="Inspect skyline"
        onClick={() => inspect("skyline")}
      />
      <button
        className="desk-light"
        aria-label="Desk lamp"
        aria-pressed={lamp}
        onClick={() => {
          light(!lamp);
          inspect("Lamp");
        }}
      />
      <button
        className={
          "entry " + (s.curve ? "bulge " : "") + (s.scan ? "lines" : "")
        }
        aria-label={power ? "Tap to enter" : "Turn monitor on"}
        style={{ "--light": brightness } as CSSProperties}
        onClick={() => {
          if (power) enter();
          else {
            on(true);
            sound("boot");
          }
        }}
      >
        {power && (
          <>
            <Icon id="identity" />
            <strong>VRY OS 21.0</strong>
            <span>TAP TO ENTER</span>
          </>
        )}
      </button>
      <button
        className="lamp-led"
        aria-label="CRT power"
        aria-pressed={power}
        onClick={() => {
          on(!power);
          inspect("Power cycle");
          sound(power ? "off" : "boot");
        }}
      >
        <i />
      </button>
      <button
        className="knobs"
        aria-label="Change brightness"
        onClick={() => {
          adjust(brightness >= 1.25 ? 0.75 : brightness + 0.25);
          inspect("Brightness");
        }}
      />
      <button
        className="coffee-cup"
        aria-label="Coffee mug"
        onClick={() => inspect("coffee")}
      >
        <i />
        <i />
      </button>
      <button
        className="station-keys"
        aria-label="Mechanical keyboard"
        onClick={() => {
          sound();
          inspect("key");
        }}
      >
        <i />
      </button>
      <button
        className="journal"
        aria-label="Replay notebook"
        onClick={() => {
          egg("Notebook");
          replay();
        }}
      />
    </div>
  );
}
