"""Sparkflows docs theme.

A Sphinx theme (inherits ``basic``) with a sticky navbar, section tabs, a
per-tab left sidebar, an "On this page" column and a modal search.

Tabs come from the captioned toctrees in the master document (``index.rst``):
each ``.. toctree::`` with a ``:caption:`` becomes one tab, and the documents it
lists become the sidebar groups of that tab.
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

# Per-process cache: (tabs, doc -> (tab index, top-level docname))
_CACHE: dict[str, Any] = {}


def _master_toctrees(env) -> list[addnodes.toctree]:
    return [t for t in env.master_doctree.findall(addnodes.toctree) if t.get("caption")]


def _build_tab_map(app: Sphinx) -> tuple[list[dict], dict[str, tuple[int, str]]]:
    if "tabs" in _CACHE:
        return _CACHE["tabs"], _CACHE["doc_map"]

    env = app.env
    tabs: list[dict] = []
    doc_map: dict[str, tuple[int, str]] = {}
    for i, toctree in enumerate(_master_toctrees(env)):
        tops = [doc for _title, doc in toctree["entries"] if doc in env.all_docs]
        if not tops:
            continue
        tabs.append({"title": toctree["caption"], "first": tops[0], "tops": tops})
        for top in tops:
            # Breadth-first walk of the toctree below each top-level document.
            queue = [top]
            while queue:
                doc = queue.pop(0)
                if doc in doc_map:
                    continue
                doc_map[doc] = (len(tabs) - 1, top)
                queue.extend(env.toctree_includes.get(doc, []))

    if tabs:
        # The home page lives in the first tab.
        doc_map.setdefault(app.config.root_doc, (0, app.config.root_doc))
        tabs[0]["first"] = app.config.root_doc

    _CACHE["tabs"], _CACHE["doc_map"] = tabs, doc_map
    return tabs, doc_map


def _node_text(node: nodes.Node) -> str:
    return node.astext().strip()


def _sidebar_groups(app: Sphinx, pagename: str, current: str, tab_index: int, maxdepth: int) -> list[dict]:
    """Resolve only the active tab's toctree and split it into groups."""
    env = app.env
    toctrees = _master_toctrees(env)
    tabs = _CACHE["tabs"]
    caption = tabs[tab_index]["title"]
    toctree = next((t for t in toctrees if t["caption"] == caption), None)
    if toctree is None:
        return []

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
        return []

    groups = []
    for blist in resolved.findall(nodes.bullet_list):
        # Only the outermost list: its items are the top-level documents.
        if not isinstance(blist.parent, addnodes.compact_paragraph):
            continue
        for item in blist.children:
            if not isinstance(item, nodes.list_item):
                continue
            ref = next(item.findall(nodes.reference), None)
            if ref is None:
                continue
            children = [c for c in item.children if isinstance(c, nodes.bullet_list)]
            html = ""
            if children:
                html = app.builder.render_partial(children[0])["fragment"]
            groups.append(
                {
                    "title": _node_text(ref),
                    "url": ref.get("refuri") or "#",
                    "current": "current" in ref.get("classes", []),
                    "items": html,
                }
            )
        break
    return groups


def _on_page_context(app: Sphinx, pagename: str, templatename: str, context: dict, doctree) -> None:
    if app.builder.format != "html" or not hasattr(app.env, "master_doctree"):
        return
    tabs, doc_map = _build_tab_map(app)
    if not tabs:
        return

    pathto = context["pathto"]
    current = pagename if pagename in doc_map else None
    if current is None and pagename in app.env.all_docs:
        current = _nearest_mapped(pagename, doc_map)
        if current is None:
            context["sf_tabs"] = [
                {"title": t["title"], "url": pathto(t["first"]), "active": False} for t in tabs
            ]
            context["sf_groups"] = []
            context["sf_eyebrow"] = ""
            return

    tab_index, top = doc_map.get(current or pagename, (0, None))
    maxdepth = int(context.get("theme_sidebar_maxdepth", 5) or 5)

    context["sf_tabs"] = [
        {"title": t["title"], "url": pathto(t["first"]), "active": i == tab_index}
        for i, t in enumerate(tabs)
    ]
    context["sf_groups"] = _sidebar_groups(app, pagename, current or pagename, tab_index, maxdepth)

    # Eyebrow above the page title: the sidebar group, or the tab for a group's own page.
    eyebrow = tabs[tab_index]["title"]
    if top and top != pagename and top in app.env.titles:
        eyebrow = _node_text(app.env.titles[top])
    context["sf_eyebrow"] = eyebrow if current else ""


def _on_build_inited(app: Sphinx) -> None:
    _CACHE.clear()


def setup(app: Sphinx) -> dict:
    app.add_html_theme("sparkflows_docs", THEME_DIR)
    app.connect("builder-inited", _on_build_inited)
    app.connect("html-page-context", _on_page_context)
    return {"version": __version__, "parallel_read_safe": True, "parallel_write_safe": True}
