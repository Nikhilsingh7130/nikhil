export class Counter {
  constructor(state) { this.state = state; }
  async fetch(request) {
    const hit = new URL(request.url).pathname === "/hit";
    let n = (await this.state.storage.get("n")) ?? 0;
    if (hit) { n += 1; await this.state.storage.put("n", n); }
    return Response.json({ count: n });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/visits") {
      const stub = env.COUNTER.get(env.COUNTER.idFromName("global"));
      const res = await stub.fetch(`https://counter${request.method === "POST" ? "/hit" : "/get"}`);
      return new Response(res.body, { headers: { "content-type": "application/json", "cache-control": "no-store" } });
    }
    return env.ASSETS.fetch(request);
  },
};
