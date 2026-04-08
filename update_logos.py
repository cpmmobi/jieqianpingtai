import json
import shutil
import os

logos_map = {
    "anxinhua": "安薪花.png",
    "jieqianbao": "借钱宝.png",
    "weiqianbao": "薇钱包.webp",
    "yuedaibao": "悦贷宝.webp",
    "jikeyouqian": "吉课有钱.ico",
    "yingdianfenqi": "盈点分期.png"
}

# 确保目标目录存在
os.makedirs("public/logos", exist_ok=True)

with open("data/platforms.json", "r", encoding="utf-8") as f:
    platforms = json.load(f)

for p in platforms:
    slug = p["slug"]
    if slug in logos_map:
        src = os.path.join("logo", logos_map[slug])
        ext = logos_map[slug].split('.')[-1]
        dest_filename = f"{slug}.{ext}"
        dest = os.path.join("public", "logos", dest_filename)
        
        if os.path.exists(src):
            shutil.copy(src, dest)
            p["logo"] = f"/logos/{dest_filename}"
            print(f"✅ Copied and updated: {slug} -> {dest_filename}")
        else:
            print(f"❌ File not found: {src}")

with open("data/platforms.json", "w", encoding="utf-8") as f:
    json.dump(platforms, f, indent=2, ensure_ascii=False)
