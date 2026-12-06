# -*- coding: utf-8 -*-
"""把源管家 py 目录生成为远程 py 配置（api 指向 cfg.m2027.icu/py/xxx.py）"""
import json, re

BASE = "https://cfg.m2027.icu/py/"
SKIP = {"源管家", "自动重启测试"}          # 管理脚本/测试脚本，不是片源
ORDER = ["影", "短", "漫", "音", "书", "直", "瑟", "助眠", "球"]

mapping = json.load(open("py/map.json", encoding="utf-8"))

def cat(name):
    m = re.match(r"\[([^\]]+)\]", name)
    return m.group(1) if m else "其他"

def rank(name):
    c = cat(name)
    return ORDER.index(c) if c in ORDER else len(ORDER)

items = [x for x in mapping if x["name"] not in SKIP]
items.sort(key=lambda x: (rank(x["name"]), x["i"]))

sites = []
for x in items:
    s = {"key": "py_%03d" % x["i"], "name": x["name"], "type": 3,
         "api": BASE + x["file"], "searchable": 1, "quickSearch": 1}
    if x.get("filterable"): s["filterable"] = 1
    if x.get("style"): s["style"] = x["style"]
    sites.append(s)

cfg = {"name": "源管家PY配置", "logo": "https://cfg.m2027.icu/logo.png",
       "sites": sites}
json.dump(cfg, open("py-config.json", "w", encoding="utf-8"),
          ensure_ascii=False, indent=1)
print("sites", len(sites))
from collections import Counter
print(Counter(cat(s["name"]) for s in sites))
