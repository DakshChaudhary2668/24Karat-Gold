export function Icon({name = "arrow", size = 18}: { name?: "arrow" | "upRight" | "down" | "pin" | "search" | "menu" | "close"; size?: number }) {
  const paths = {
    arrow: "M4 12h15m-6-6 6 6-6 6", upRight: "M6 18 18 6M6 6h12v12",
    down: "M12 3v17m-6-6 6 6 6-6",
    pin: "M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Zm-4.5 0a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Z",
    search: "M16 16l5 5m-3.5-11a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z",
    menu: "M3 8h18M3 16h18", close: "M5 5l14 14M19 5 5 19",
  };
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]}/></svg>;
}
