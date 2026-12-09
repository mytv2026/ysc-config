// cfg2.img27.icu 已并入主站：所有请求 302 到 cfg.m2027.icu（保留路径与 ?t= 卡密参数）
// 原老后台（ysc-config-2 脚本）不再提供页面；管理后台统一走 https://cfg.m2027.icu/admin
export default {
  async fetch(request) {
    const u = new URL(request.url);
    const target = 'https://cfg.m2027.icu' + u.pathname + u.search;
    return new Response(null, { status: 302, headers: { location: target, 'cache-control': 'no-store' } });
  }
};
