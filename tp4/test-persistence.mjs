import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "chirpy-test-"));
const port = 39451;
let server;
let token;

async function start() {
  server = spawn(process.execPath, ["dist/server.js"], {
    env: { ...process.env, PORT: String(port), CHIRPY_DB: join(dir, "test.sqlite") },
    stdio: ["ignore", "pipe", "inherit"],
  });
  await Promise.race([
    once(server.stdout, "data"),
    once(server, "exit").then(() => { throw new Error("Serveur indisponible"); }),
  ]);
}

async function stop() {
  if (server.exitCode !== null || server.signalCode) return;
  const exit = once(server, "exit");
  server.kill();
  await exit;
}

async function request(path, method = "GET", body, status = 200) {
  const response = await fetch("http://127.0.0.1:" + port + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: "Bearer " + token }),
    },
    body: JSON.stringify(body),
  });
  assert.equal(response.status, status, method + " " + path);
  if (status !== 204) return response.json();
}

try {
  await start();
  const following = "/users/me/following";
  await request(following, "GET", undefined, 401);
  const other = (await request("/posts"))[0].author;
  const target = following + "/" + other.id;
  const credentials = { username: "test_sqlite", password: "test123" };
  const account = await request("/auth/register", "POST", { ...credentials, displayName: "Test" }, 201);
  token = account.token;
  await request(following + "/" + account.user.id, "PUT", undefined, 400);
  await request(following + "/missing", "PUT", undefined, 404);
  await request(target, "PUT", undefined, 204);
  await request(target, "PUT", undefined, 204);
  const post = await request("/posts", "POST", { content: "Avant" }, 201);
  const path = "/posts/" + post.id;
  await request(path, "PATCH", { content: "Après" }, 204);
  await request(path + "/like", "POST");
  await request(path + "/favorite", "POST", undefined, 204);
  await stop();

  await start();
  assert.deepEqual(await request("/auth/me"), account.user);
  assert.deepEqual(await request(following), [other]);
  await request(target, "DELETE", undefined, 204);
  const saved = await request(path);
  assert.equal(saved.content, "Après");
  assert.equal(saved.likedByMe, true);
  assert.equal(saved.favoritedByMe, true);
  assert.equal((await request("/posts")).length, 16);
  assert.deepEqual((await request("/auth/login", "POST", credentials)).user, account.user);
  await request(path, "DELETE", undefined, 204);
  await stop();

  await start();
  assert.deepEqual(await request(following), []);
  await request(path, "GET", undefined, 404);
  assert.equal((await request("/posts")).length, 15);
  console.log("Deux redémarrages validés, données conservées et suppression définitive.");
} finally {
  await stop();
  rmSync(dir, { recursive: true, force: true });
}
