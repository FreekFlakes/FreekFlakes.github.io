"""Encrypt the Korea travel plans for Korea.exe.

Reads the plaintext plans (default: korea/plans.txt, which is git-ignored),
asks for a password and writes korea/plans.enc.json. Only the encrypted file
belongs in the repository; the website decrypts it in the browser.

Usage:
    python tools/encrypt_korea.py [input.txt] [output.json]

Requires:  python -m pip install cryptography
"""

import base64
import getpass
import json
import os
import sys
from pathlib import Path

from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

# Stored in the output file; js/script.js reads it from there.
ITERATIONS = 600_000

ROOT = Path(__file__).resolve().parent.parent


def b64(data: bytes) -> str:
    return base64.b64encode(data).decode("ascii")


def ask_password() -> str:
    # KOREA_PASSWORD allows non-interactive use (e.g. local testing).
    env = os.environ.get("KOREA_PASSWORD")
    if env:
        return env
    first = getpass.getpass("Password: ")
    if len(first) < 8:
        sys.exit("Use a password of at least 8 characters.")
    if getpass.getpass("Repeat password: ") != first:
        sys.exit("Passwords do not match.")
    return first


def main() -> None:
    src = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "korea" / "plans.txt"
    dst = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / "korea" / "plans.enc.json"

    if not src.exists():
        sys.exit(f"Plans file not found: {src}")

    plaintext = src.read_text(encoding="utf-8").encode("utf-8")
    password = ask_password()

    salt = os.urandom(16)
    iv = os.urandom(12)
    key = PBKDF2HMAC(
        algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITERATIONS
    ).derive(password.encode("utf-8"))
    ciphertext = AESGCM(key).encrypt(iv, plaintext, None)

    payload = {
        "v": 1,
        "kdf": "PBKDF2-SHA256",
        "iterations": ITERATIONS,
        "salt": b64(salt),
        "iv": b64(iv),
        "data": b64(ciphertext),
    }
    dst.parent.mkdir(parents=True, exist_ok=True)
    dst.write_text(json.dumps(payload, indent=2) + "\n", encoding="utf-8")
    print(f"Encrypted {src.name} -> {dst}")


if __name__ == "__main__":
    main()
