#!/bin/sh
# Test sur une instance locale du backend, avec les comptes de démonstration.
set -eu
python3 - "${1:-3001}" <<'PY'
import json
import sys
from urllib.request import Request, urlopen
from urllib.error import HTTPError

base = f"http://localhost:{int(sys.argv[1])}"

def api(method, route, token=None, data=None, expected=200):
    headers = {"Content-Type": "application/json"}
    if token:
        headers["Authorization"] = "Bearer " + token
    payload = None if data is None else json.dumps(data).encode()
    req = Request(base + route, data=payload, headers=headers, method=method)
    try:
        response = urlopen(req, timeout=10)
    except HTTPError as exc:
        response = exc
    with response:
        if response.status != expected:
            raise RuntimeError(f"{method} {route} : reçu {response.status}, attendu {expected}")
        body = response.read()
        return json.loads(body) if body else None

def login(name):
    return api("POST", "/auth/login", data={"username": name, "password": name+"123"})["token"]

alice, bob = login("alice"), login("bob")
post = api("POST", "/posts", alice, {"content": "Test temporaire TP3"}, 201)
route = "/posts/" + post["id"]
try:
    api("DELETE", route, bob, expected=403)
    api("PATCH", route, bob, {"content": "Autre auteur"}, 403)
    for text in (" ", "x" * 281):
        api("PATCH", route, alice, {"content": text}, 400)
    api("PATCH", route, alice, {"content": " Test édité "}, 204)
    assert api("GET", route, alice)["content"] == "Test édité"
    api("POST", route + "/favorite", expected=401)
    api("POST", route + "/favorite", bob, expected=204)
    def read_post(token):
        return next(p for p in api("GET", "/posts", token) if p["id"] == post["id"])
    assert read_post(bob)["favoritedByMe"] is True
    assert read_post(alice)["favoritedByMe"] is False
    api("POST", route + "/like", bob)
    assert read_post(bob)["favoritedByMe"] and read_post(bob)["likedByMe"]
    api("POST", route + "/favorite", bob, expected=204)
    assert not read_post(bob)["favoritedByMe"] and read_post(bob)["likedByMe"]
finally:
    api("DELETE", route, alice, expected=204)
api("GET", route, alice, expected=404)
api("POST", route + "/favorite", bob, expected=404)
print("E1, E2, E3 OK. Publication temporaire supprimée.")
PY
