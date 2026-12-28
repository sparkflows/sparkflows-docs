"""Sparkflows docs theme.

A Sphinx theme (inherits ``basic``) with a sticky navbar, header tabs, a left
sidebar, an "On this page" column and a modal search.

Sidebar: every entry of the toctree in the master document (``index.rst``) is
one section. The home page lists all sections. Every other page lists the
sections of its header tab, with the one being read open.

Header tabs: the ``header_tabs`` theme option in ``conf.py``, a list of
``{"title": ..., "doc": ...}``. A tab whose ``doc`` is a sidebar section lists
that section. The tab marked ``"default": True`` lists the sections without a
tab of their own.
"""

from __future__ import annotations

import inspect
import os
from typing import Any

from docutils import nodes
from sphinx import addnodes
from sphinx.application import Sphinx
from sphinx.environment.adapters.toctree import _resolve_toctree

__version__ = "0.1.0"
THEME_DIR = os.path.dirname(os.path.abspath(__file__))
_RESOLVE_TAKES_TAGS = "tags" in inspect.signature(_resolve_toctree).parameters


class _LinksFrom:
    def __init__(self, builder, pagename: str) -> None:
        self._builder = builder
        self._pagename = pagename

    def get_relative_uri(self, from_: str, to: str, typ: str | None = None) -> str:
        return self._builder.get_relative_uri(self._pagename, to, typ)

    def __getattr__(self, name: str) -> Any:
        return getattr(self._builder, name)


def _nearest_mapped(pagename: str, doc_map: dict[str, tuple[int, str]]) -> str | None:
    parts = pagename.split("/")
    for i in range(len(parts) - 1, 0, -1):
        base = "/".join(parts[:i])
        for candidate in (base + "/index", base):
            if candidate in doc_map:
                return candidate
    return None

# Per-process cache: {"sections": [...], "doc_map": {doc: section docname}}
_CACHE: dict[str, Any] = {}


def _build_sections(app: Sphinx) -> tuple[list[dict], dict[str, str]]:
    """List the sections of the master toctree and map every document to its section."""
    if "sections" in _CACHE:
        return _CACHE["sections"], _CACHE["doc_map"]

    env = app.env
    sections: list[dict] = []
    doc_map: dict[str, str] = {}
    for toctree in env.master_doctree.findall(addnodes.toctree):
        for title, doc in toctree["entries"]:
            if doc not in env.all_docs:
                continue
            sections.append({"doc": doc, "title": title or _node_text(env.titles[doc]), "toctree": toctree})
            # Breadth-first walk of the toctree below the section's landing page.
            queue = [doc]
            while queue:
                child = queue.pop(0)
                if child in doc_map:
                    continue
                doc_map[child] = doc
                queue.extend(env.toctree_includes.get(child, []))

    _CACHE["sections"], _CACHE["doc_map"] = sections, doc_map
    return sections, doc_map


def _node_text(node: nodes.Node) -> str:
    return node.astext().strip()


def _section_items(app: Sphinx, pagename: str, current: str, section: dict, maxdepth: int) -> str:
    """Render the pages below one section, with the branch of ``current`` open."""
    env = app.env
    toctree = section["toctree"].deepcopy()
    toctree["entries"] = [(t, d) for t, d in toctree["entries"] if d == section["doc"]]
    toctree["includefiles"] = [section["doc"]]

    builder = app.builder if current == pagename else _LinksFrom(app.builder, pagename)
    options: dict[str, Any] = {
        "prune": True,
        "maxdepth": maxdepth,
        "titles_only": True,
        "collapse": False,
        "includehidden": True,
    }
    if _RESOLVE_TAKES_TAGS:
        options["tags"] = app.builder.tags
    resolved = _resolve_toctree(env, current, builder, toctree, **options)
    if resolved is None:
        return ""
    # The outermost list holds the section itself; its nested list holds the pages.
    item = next(resolved.findall(nodes.list_item), None)
    pages = next((c for c in item.children if isinstance(c, nodes.bullet_list)), None) if item else None
    return app.builder.render_partial(pages)["fragment"] if pages else ""


def _view(tabs: list[dict], sections: list[dict], pagename: str, home: str | None) -> dict:
    titles = {s["doc"]: s["title"] for s in sections}
    own = {t["doc"] for t in tabs}
    listed = [[d for d in titles if d == t["doc"] or (t.get("default") and d not in own)] for t in tabs]
    tab = next((i for i, docs in enumerate(listed) if home in docs), None)
    if tab is None:
        tab = next((i for i, t in enumerate(tabs) if t["doc"] == pagename), None)
    shown = (listed[tab] if tab is not None else None) or titles
    # Eyebrow above the page title: the section, or the header tab for a section's own page.
    eyebrow = titles.get(home, "")
    if home == pagename:
        eyebrow = tabs[tab]["title"] if tab is not None else ""
    return {"tab": tab, "sections": [s for s in sections if s["doc"] in shown], "eyebrow": eyebrow}


def _on_page_context(app: Sphinx, pagename: str, templatename: str, context: dict, doctree) -> None:
    if app.builder.format != "html" or not hasattr(app.env, "master_doctree"):
        return
    sections, doc_map = _build_sections(app)
    if not sections:
        return

    pathto = context["pathto"]
    current = pagename if pagename in doc_map else None
    if current is None and pagename in app.env.all_docs:
        # Pages outside the toctree use the sidebar of the nearest index page.
        current = _nearest_mapped(pagename, doc_map)
    home = doc_map.get(current) if current else None
    maxdepth = int(context.get("theme_sidebar_maxdepth", 5) or 5)
    tabs = context.get("theme_header_tabs") or []

    view = _view(tabs, sections, pagename, home)
    context["sf_tabs"] = [
        {"title": t["title"], "url": pathto(t["doc"]), "active": i == view["tab"]} for i, t in enumerate(tabs)
    ]
    context["sf_groups"] = [
        {
            "title": s["title"],
            "url": pathto(s["doc"]),
            "active": s["doc"] == home,
            "current": s["doc"] == current,
            "items": _section_items(app, pagename, current, s, maxdepth) if s["doc"] == home else "",
        }
        for s in view["sections"]
    ]
    context["sf_eyebrow"] = view["eyebrow"]


def _on_build_inited(app: Sphinx) -> None:
    _CACHE.clear()


def setup(app: Sphinx) -> dict:
    app.add_html_theme("sparkflows_docs", THEME_DIR)
    app.connect("builder-inited", _on_build_inited)
    app.connect("html-page-context", _on_page_context)
    return {"version": __version__, "parallel_read_safe": True, "parallel_write_safe": True}
