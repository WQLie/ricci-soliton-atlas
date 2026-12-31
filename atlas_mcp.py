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

from atlas_client import get, search, members, references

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


def page(value, offset):
    if offset < 0:
        raise ValueError("offset must be nonnegative")
    text = compact(value)
    if offset >= len(text):
        raise ValueError("offset exceeds the response length")
    if len(text) <= PAGE and not offset:
        return text
    end = offset + PAGE
    return compact({"offset": offset, "next_offset": end if end < len(text) else None,
                    "json_fragment": text[offset:end]})


Sign = Literal["", "positive", "nonnegative", "flat", "mixed", "nonpositive", "negative", "other", "unlisted"]
Pic = Literal["", "strict", "weak", "atleast", "fails", "other", "na", "unlisted"]


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_members(
    dim: int | None = None,
    shelf: Literal["", "shrinking", "steady", "expanding", "einstein"] = "",
    scope: Literal["any", "family"] = "any",
    lang: Literal["en", "zh"] = "en",
    limit: int = 10,
    ric: Literal["", "positive", "nonnegative", "semipositive", "flat", "mixed", "changing",
                 "nonpositive", "negative", "other", "unlisted"] = "",
    sectional: Sign = "", operator: Sign = "", scalar: Sign = "",
    pic: Pic = "", pic1: Pic = "", pic2: Pic = "",
    precision: Literal["", "exact", "bounds", "partial", "unlisted"] = "",
    offset: int = 0,
) -> str:
    """Match all curvature filters on the same member or whole family. Real dim 1–64.
    scope=family excludes branch-only matches. PIC atleast includes strict. Read parameters
    via atlas_get for assumptions. Follow next_offset before drawing conclusions.
    """
    rows = await asyncio.to_thread(members, dim=dim, shelf=shelf, scope=scope, lang=lang,
                                   limit=limit, ric=ric, sectional=sectional, operator=operator,
                                   scalar=scalar, pic=pic, pic1=pic1, pic2=pic2, precision=precision)
    return page(rows, offset)


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_references(query: str, limit: int = 8, offset: int = 0) -> str:
    """Find publications by author, title or number. An exact ID such as arxiv-2509.05470
    returns all uses. Distinguish cited statements from calculation inputs. Reassemble
    json_fragment in next_offset order until next_offset is null.
    """
    return page(await asyncio.to_thread(references, query, limit=limit), offset)


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_get(slug: str, field: str = "fields",
                    lang: Literal["en", "zh"] = "en", offset: int = 0) -> str:
    """List fields, read a property with its citation or request parameters where available.
    Follow next_offset before citing long results."""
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
    return page(value, offset)


if __name__ == "__main__":
    mcp.run(transport="stdio")
