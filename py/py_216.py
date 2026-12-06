# -*- coding: utf-8 -*-
from base.spider import Spider

class Spider(Spider):
    def homeContent(self, filter):
        return {"class": [{"type_id": "1", "type_name": "测试分类"}], "list": [{"vod_id": "1", "vod_name": "自动重启测试", "vod_pic": "", "vod_remarks": "v8.1验证"}]}
    def categoryContent(self, tid, pg, filter, ext):
        return {"list": [], "page": 1, "pagecount": 1}