// Same-origin API stub for trials. Returns the prototype lifecycle.
// Attach a D1 binding named DB when a trial needs durable state.
export async function onRequestGet() {
  return Response.json({ command: "Water the north beds",
    states: ["submitted","claimed","in progress","receipt received","verified/closed"] });
}
