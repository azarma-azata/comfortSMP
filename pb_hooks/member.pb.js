/// <reference path="../pb_data/types.d.ts" />

routerAdd("GET", "/ping", e => e.string(200, "ok"));

routerAdd("GET", "/m/{member_name}", e => {
    const slug = e.request.pathValue("member_name");

    let member;
    try {
        member = $app.findFirstRecordByData("members", "slug", slug);
    } catch (_) {
        return e.html(404, "<h1>Member not found</h1>");
    }

    const html = $template
        .loadFiles(`${__hooks}/views/layout.html`, `${__hooks}/views/header.html`, `${__hooks}/views/footer.html`)
        .render({
            display_name: member.getString("display_name"),
            slug: member.getString("slug"),
        });

    return e.html(200, html);
});
