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

from atlas_client import get, search, members, references, guide

mcp = FastMCP("Atlas of Ricci Solitons")
READ = ToolAnnotations(readOnlyHint=True, destructiveHint=False, idempotentHint=True)
PAGE = 8000


def compact(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_search(query: str, limit: int = 5, page: int = 0) -> str:
    """Find Ricci solitons and Einstein metrics by English or Chinese name or slug. Pass page=1 for total and next_page. Preserve status and needsVerification."""
    rows = await asyncio.to_thread(search, query, limit=max(1, min(limit, 10)), page=page)
    keys = ("slug", "name", "shelf", "type", "dim", "compact", "status")
    keys += ("needsVerification",)
    def brief(row):
        return {k: row[k] for k in keys if k in row}
    if page:
        return compact({**rows, "items": [brief(row) for row in rows["items"]]})
    return compact([brief(row) for row in rows])


def fragment(value, offset):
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


Sign = Literal["", "nonnegative_zero", "nonpositive_zero", "positive", "nonnegative", "flat", "mixed", "nonpositive", "negative", "other", "unlisted"]
Pic = Literal["", "strict", "weak", "atleast", "fails", "other", "na", "unlisted"]


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_members(
    dim: int | None = None,
    shelf: Literal["", "shrinking", "steady", "expanding", "einstein"] = "",
    scope: Literal["any", "family"] = "any",
    lang: Literal["en", "zh"] = "en",
    limit: int = 10,
    page: int = 1, kahler: bool | None = None, compact: bool | None = None,
    evidence: Literal["", "screened", "standard", "preprint", "candidate", "unpublished"] = "",
    ric: Literal["", "nonnegative_zero", "nonpositive_zero", "positive", "nonnegative", "semipositive", "flat", "mixed", "changing",
                 "nonpositive", "negative", "other", "unlisted"] = "",
    sectional: Sign = "", operator: Sign = "", scalar: Sign = "",
    pic: Pic = "", pic1: Pic = "", pic2: Pic = "",
    precision: Literal["", "exact", "bounds", "partial", "unlisted"] = "",
    offset: int = 0,
) -> str:
    """Match on a single member or a whole family, dim a positive integer. Nonnegative
    includes flat and positive, nonnegative_zero requires an attained zero. Use scope=family
    for family-wide curvature only. Preserve status and needsVerification. screened omits
    candidates, unpublished and flagged entries. Read parameters via atlas_get. Follow
    next_offset for fragments of one page, then next_page with offset=0 for more hits.
    partial warns of incomplete dimension checks. page=0 returns a legacy list.
    """
    rows = await asyncio.to_thread(members, dim=dim, shelf=shelf, scope=scope, lang=lang,
                                   page=page, kahler=kahler, compact=compact, evidence=evidence,
                                   limit=limit, ric=ric, sectional=sectional, operator=operator,
                                   scalar=scalar, pic=pic, pic1=pic1, pic2=pic2, precision=precision)
    return fragment(rows, offset)


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_references(query: str, limit: int = 8, offset: int = 0, page: int = 0) -> str:
    """Find publications by author, title or number. An exact ID such as arxiv-2509.05470
    returns all uses. Distinguish cited statements from calculation inputs. Reassemble
    json_fragment in next_offset order. For keyword results use page=1 for totals.
    """
    return fragment(await asyncio.to_thread(references, query, limit=limit, page=page), offset)


@mcp.tool(annotations=READ, structured_output=False)
async def atlas_guide(section: Literal["", "counterexamples", "relations", "classification"] = "",
                      query: str = "", slug: str = "", kind: str = "", lang: Literal["en", "zh"] = "en",
                      page: int = 1, limit: int = 5, offset: int = 0) -> str:
    """Find explicit counterexamples, relations or scoped classifications. For classification,
    use kind=exists, classified, excluded, open or missing. A coverage gap is not a theorem.
    Read status and linked sources. Follow next_offset then next_page, resetting offset."""
    data = await asyncio.to_thread(guide, section, query, slug, lang, limit, page, kind)
    return fragment(data, offset)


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
    return fragment(value, offset)


if __name__ == "__main__":
    mcp.run(transport="stdio")
