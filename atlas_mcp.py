# /// script
# requires-python = ">=3.10"
# dependencies = ["mcp>=1.12,<2"]
# ///
"""Run with uv run atlas_mcp.py. Keep atlas_client.py beside this file."""

import asyncio
import json
import re
from typing import Literal
from urllib.error import HTTPError

from mcp.server.fastmcp import FastMCP
from mcp.types import ToolAnnotations

from atlas_client import get, search

mcp = FastMCP("Atlas of Ricci Solitons")
READ = ToolAnnotations(readOnlyHint=True, destructiveHint=False, idempotentHint=True)
PAGE = 8000


def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_search(query: str, limit: int = 5) -> str:
    """Find Ricci solitons and Einstein metrics by English or Chinese name or slug. Up to 10 hits."""
    rows = await asyncio.to_thread(search, query, limit=max(1, min(limit, 10)))
    keys = ("slug", "name", "shelf", "type", "dim", "compact", "status")
    return compact([{k: row[k] for k in keys if k in row} for row in rows])


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_get(slug: str, field: str = "fields",
                    lang: Literal["en", "zh"] = "en", offset: int = 0) -> str:
    """List available fields or read one (e.g. fik, sectional). Use next_offset to finish long results before citing."""
    if offset < 0:
        raise ValueError("offset must be nonnegative")
    listed = not re.fullmatch(r"[a-zA-Z][a-zA-Z0-9]*", field)
    try:
        value = await asyncio.to_thread(get, slug, "fields" if listed else field, lang=lang)
    except HTTPError as error:
        if error.code != 404 or listed or field == "fields":
            raise
        value = await asyncio.to_thread(get, slug, "fields", lang=lang)
        listed = True
    if listed:
        value = {"error": "Unknown field. Choose a key from fields.", "available": value}
    text = compact(value)
    if offset >= len(text):
        raise ValueError("offset exceeds the response length")
    if len(text) <= PAGE and not offset:
        return text
    end = offset + PAGE
    return compact({"offset": offset, "next_offset": end if end < len(text) else None,
                    "json_fragment": text[offset:end]})


if __name__ == "__main__":
    mcp.run(transport="stdio")
